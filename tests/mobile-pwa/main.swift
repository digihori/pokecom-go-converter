import UIKit
import Network

class App: UIResponder, UIApplicationDelegate {
    func application(_ application:UIApplication, configurationForConnecting session:UISceneSession, options:UIScene.ConnectionOptions)->UISceneConfiguration{
        let config=UISceneConfiguration(name:nil,sessionRole:session.role)
        config.delegateClass=Scene.self
        return config
    }
}
class Scene:UIResponder,UIWindowSceneDelegate {
    var window:UIWindow?
    var listener:NWListener?
    var mode="old"
    let port=Int.random(in:34000...53000)
    let root=Bundle.main.bundleURL
    let label=UILabel()
    var task=UIBackgroundTaskIdentifier.invalid
    func log(_ text:String){
        print("PWA "+text)
        fflush(stdout)
        label.text=text
        let url=FileManager.default.urls(for:.documentDirectory,in:.userDomainMask)[0].appendingPathComponent("report.txt")
        let old=(try? String(contentsOf:url,encoding:.utf8)) ?? ""
        try? (old+text+"\n").write(to:url,atomically:true,encoding:.utf8)
    }
    func scene(_ scene:UIScene,willConnectTo session:UISceneSession,options:UIScene.ConnectionOptions){
        let w=UIWindow(windowScene:scene as! UIWindowScene)
        let application=UIApplication.shared
        log("connected")
        let vc=UIViewController()
        vc.view.backgroundColor = .systemBackground
        label.frame=vc.view.bounds
        label.numberOfLines=0
        label.textAlignment = .center
        label.text="PWA ローカル試験"
        vc.view.addSubview(label)
        w.rootViewController=vc
        w.makeKeyAndVisible()
        window=w
        task=application.beginBackgroundTask(withName:"PWA localhost test"){ self.stop() }
        DispatchQueue.main.asyncAfter(deadline:.now()+0.6){self.listen(true)}
    }
    func stop(){
        listener?.cancel()
        if task != .invalid {UIApplication.shared.endBackgroundTask(task);task = .invalid}
    }
    func listen(_ open:Bool){
        do {
            let params=NWParameters.tcp
            params.allowLocalEndpointReuse=true
            params.requiredLocalEndpoint = .hostPort(host:"127.0.0.1",port:NWEndpoint.Port(rawValue:UInt16(port))!)
            let server=try NWListener(using:params)
            listener=server
            server.stateUpdateHandler={state in
                if case .ready=state {
                    self.log("listening")
                    if open {
                        DispatchQueue.main.asyncAfter(deadline:.now()+0.5){
                            UIApplication.shared.open(URL(string:"http://127.0.0.1:\(self.port)/driver/")!)
                        }
                    }
                }
                if case .failed=state {self.log("listenerFailed")}
            }
            server.newConnectionHandler={conn in
                conn.start(queue:.main)
                self.read(conn,Data())
            }
            server.start(queue:.main)
        } catch {log("listenError")}
    }
    func read(_ c:NWConnection,_ prior:Data){
        c.receive(minimumIncompleteLength:1,maximumLength:16384){data,_,done,error in
            guard let data=data,error==nil else {c.cancel();return}
            let bytes=prior+data
            let req=String(decoding:bytes,as:UTF8.self)
            if !req.contains("\r\n\r\n") {
                if done || bytes.count>16384 {c.cancel()}else{self.read(c,bytes)}
                return
            }
            let args=req.split(separator:" ")
            guard args.count>1,args[0]=="GET" else {c.cancel();return}
            let path=String(args[1].prefix(while:{$0 != "?"}))
            self.serve(c,path)
        }
    }
    func serve(_ c:NWConnection,_ path:String){
        var body=Data("ok".utf8),status="200 OK",mime="text/plain"
        var finish=false
        if path.hasPrefix("/log/"){
            let msg=String(path.dropFirst(5).prefix(160))
            log(msg)
            finish=msg=="PASS" || msg.hasPrefix("FAIL")
        }else if path=="/current" || path=="/broken" {mode=String(path.dropFirst())}
        else if path=="/cut" || path=="/ping" {}
        else if mode=="broken" && path=="/app/save.js" {log("injected404");status="404 Not Found"}
        else if (path.hasPrefix("/app/") || path.hasPrefix("/driver/")) && !path.contains(".."){
            let file=path.hasSuffix("/") ? path+"index.html" : path
            let target=path.hasPrefix("/driver/") ? String(file.dropFirst()) : (mode=="old" ? "old" : "current")+String(file.dropFirst(4))
            let ext=String(target.split(separator:".").last ?? "")
            if let type=["js":"text/javascript","mjs":"text/javascript","html":"text/html","json":"application/json","css":"text/css","png":"image/png","svg":"image/svg+xml","webmanifest":"application/manifest+json"][ext],let payload=try? Data(contentsOf:root.appendingPathComponent(target)){
                body=payload;mime=type
            }else{status="404 Not Found"}
        }else{status="404 Not Found"}
        let head="HTTP/1.1 \(status)\r\nCache-Control: no-store\r\nContent-Type: \(mime)\r\nContent-Length: \(body.count)\r\nConnection: close\r\n\r\n"
        c.send(content:Data(head.utf8)+body,completion:.contentProcessed{_ in
            c.cancel()
            if path=="/cut"{
                self.listener?.cancel()
                self.log("down")
                DispatchQueue.main.asyncAfter(deadline:.now()+12){self.listen(false)}
            }
            if finish {self.stop()}
        })
    }
}
UIApplicationMain(CommandLine.argc,CommandLine.unsafeArgv,nil,NSStringFromClass(App.self))
