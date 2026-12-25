# Pokecom GO Converter user guide

[日本語](guide-ja.md) · [Project overview](../README.md)

Choose **Create WAV** to send a program to a pocket computer, or **Decode WAV** to recover one from a recording. Each mode keeps its own settings. The browser processes your source and audio locally.

## Before updating from the original CASIO version

Before selecting **下書きを保存して更新** (save draft and update), follow these steps. Programs saved only with **端末に保存** will not be accessible from the new interface.

1. Export any work in the editor using the old **.bas 保存** button.
2. Open **保存一覧** (saved programs) and export each program you want to keep as a separate BAS file.
3. Check the files before updating. Use **Open file** to import them in the new version.

The new version does not offer the old saved list or automatically restore drafts. **There is no autosave.** Save your files before closing, reloading or updating the page.

## Models and formats

| Brand and models | BASIC | Machine code |
|---|---|---|
| CASIO PB-100, PB-110 | SAVE / SAVE A | — |
| SHARP PC-1245 | OLD | OLD BIN |
| SHARP PC-1250, PC-1251, PC-1255 | OLD | — |
| SHARP PC-1260, PC-1261, PC-1350, PC-1401, PC-1402, PC-1450, PC-1460 | S1 | S1 BIN |
| SHARP PC-1360, PC-1360K, PC-1470U | S2 | S1 BIN |

The converter reads and writes the formats listed above. SHARP BASIC programs must be unprotected. CASIO PUT and GET are unsupported.

Hardware loading has succeeded for CASIO BASIC, SHARP BASIC on PC-1245, PC-1401 and PC-1360K, and SHARP S1 BIN. Tests do not cover every model. CASIO LOAD A, SHARP OLD BIN and loading by a seven-character tape name have not been verified separately.

## Create a WAV and load it on a device

1. Under **Encoding settings**, choose the brand, model and data type.
2. Paste a numbered BASIC listing or open a UTF-8 or Shift_JIS text file. The file limit is 64 KiB. The editor accepts up to 65,536 characters and 4,096 lines.
3. Set the tape name. CASIO uses 1–8 ASCII letters or digits. SHARP accepts up to 7 characters. Letters and digits work on both. You can choose a separate file name when saving.
4. The WAV is created automatically after validation. Use **Download BAS** for the source or **Download WAV** for the audio. **Last successful conversion** links to the previous WAV if the current input fails.
5. Connect the audio output to the cassette interface. Put the pocket computer in load mode, then play from the beginning. Playback and download use the same WAV.

**Remove earphones before playback.** If loading fails, change the volume in small steps and start from the beginning each time. Low volume can prevent CASIO loading from Android. The best level depends on your playback device and connection.

| Output | Sample rate | PCM | Waveform |
|---|---:|---|---|
| CASIO | 22,050 Hz | 8-bit mono | Sine |
| SHARP | 48,000 Hz | 8-bit mono | Square, 80% amplitude |

### CASIO banks and steps

- **SAVE → LOAD** transfers one selected bank. The original bank number cannot be recovered from the recording.
- **SAVE A → LOAD A** transfers P0 through P9, including empty banks. **LOAD A overwrites all banks. Back up your programs first.**
- Opening a file with bank headings selects SAVE A. Unlabelled source goes into P0. This example uses P0 and P2.

```basic
[P0]
10 PRINT "HELLO"
20 END
[P2]
10 PRINT "PB"
20 END
```

The gauge counts the selected bank for SAVE or all banks for SAVE A. The tick marks the standard 544 steps. The right edge marks 1,568 expanded steps. Extra variable storage is excluded. You can create a WAV above either limit. Check available memory before loading.

### SHARP machine code

Select **BIN** and choose a file. Check that the start and end addresses fit the device memory. Addresses are hexadecimal, from 0000 through FFFF.

| Extension | Input | Output |
|---|---|---|
| .bin | Raw bytes. Enter the start address. | Raw bytes without an address |
| .dmp | Dump with four-digit addresses | Default. Up to 16 bytes per row |
| .hex | Dump or Intel HEX | Same dump as .dmp |
| .ihx | Intel HEX | Unavailable |

A dump row looks like `C200  01 02 FF`. Text files must be UTF-8 and at most 4 MiB. Overlapping addresses are rejected. Gaps are filled with 00. **Intel HEX is input only.** Save as DMP or HEX to keep the addresses.

## Decode a recording

1. Under **Decode WAV**, choose the recording’s brand. Automatic detection searches within that brand.
2. Choose the WAV and press **Decode recording**. Keep the page open while decoding. You can cancel and retry.
3. If several models match, choose the source device under **Model for preview**. Turn off automatic detection to specify the model and data type manually.
4. Check the result, then use **Save BAS**, **Save file** or **Copy all**. Changing the file or settings leaves the previous result visible until you decode again.

For new recordings, use **uncompressed PCM WAV at 44.1 or 48 kHz, 16-bit**. Include the entire sync tone and the end of the recording. Use one recording per file.

| Brand | Input rates | Mono or stereo input |
|---|---|---|
| CASIO | 8–192 kHz | 8/16/24/32-bit integer PCM or 32-bit float |
| SHARP | 8, 16, 24, 32, 44.1 or 48 kHz | 8/16-bit integer PCM |

Batch extraction, partial recovery, RF64 and multiple data chunks are unsupported. Long recordings are read in chunks. CASIO progress may restart when the channel or processing pass changes.

### Troubleshooting

- **Format not detected.** Check the brand and the start of the recording. Detection skips initial silence and examines about three seconds after the sync tone. Try manual selection.
- **Signal on one side only.** Select Left or Right. By default, SHARP BASIC mixes both channels. Other modes select a channel automatically.
- **Decoding stops partway through.** Check for dropouts, low volume or clipping near the reported time. Peak readings alone cannot identify the cause.
- **BASIC diagnostics.** Source rows count from the top of the editor. BASIC line numbers are part of the program. Save a copy of the recovered text before editing.

## Offline use and updates

Open the app online and wait for **Ready offline** at the bottom. If you add it to the home screen, open the icon online once and check again. After clearing site data, reconnect to prepare offline access. When an update is available, finish converting and save your files before pressing **Update**.

Tests on iPhone Safari and Android Chrome confirmed conversion in a newly opened browser view while the local server was stopped. Standalone launch from a home screen icon and uninterrupted operation while the screen is locked remain unverified.
