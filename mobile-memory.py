"""Extract one WebContent process from xctrace Activity Monitor XML (no device data)."""
import argparse
import csv
import sys
import xml.etree.ElementTree as ET
from datetime import datetime

parser = argparse.ArgumentParser()
parser.add_argument("toc", help="xctrace export --toc XML")
parser.add_argument("table", help="activity-monitor-process-live XML")
parser.add_argument("pid", type=int, help="WebContent PID for the test tab")
parser.add_argument("start", type=datetime.fromisoformat, help="Mac start event time with time zone")
parser.add_argument("end", type=datetime.fromisoformat, help="Mac PASS event time with time zone")
parser.add_argument("--continuation", action="store_true", help="allow a trace that begins during decoding")
args = parser.parse_args()
origin = datetime.fromisoformat(ET.parse(args.toc).findtext(".//start-date"))
start = (args.start - origin).total_seconds()
end = (args.end - origin).total_seconds()
# A continuation trace may begin after decoding has started.
if start >= end or end <= 0 or (start < 0 and not args.continuation):
    parser.error("check trace and event times")
table = ET.parse(args.table)
columns = [c.text for c in table.findall(".//schema/col/mnemonic")]
refs = {e.get("id"): e for e in table.iter() if e.get("id")}
out = csv.writer(sys.stdout, lineterminator="\n")
out.writerow(["start_vs_decode_s","end_vs_decode_s","phase","physical_footprint_MiB","real_mem_MiB"])
matched = 0
for row in table.findall(".//row"):
    values = dict(zip(columns, (refs.get(e.get("ref"), e) for e in row)))
    if "WebContent" not in values["process"].get("fmt","") or values["pid"].text != str(args.pid):
        continue
    left = int(values["start"].text)/1e9
    right = left + int(values["duration"].text)/1e9
    phase = "before" if right <= start else "after" if left >= end else "overlap"
    def mib(key):
        size = values[key].text
        return round(int(size)/1048576,3) if size else ""
    out.writerow([round(left-start,3), round(right-start,3), phase, mib("memory-physical-footprint"), mib("memory-real")])
    matched += 1
if not matched:
    parser.error("no WebContent samples for requested PID")
