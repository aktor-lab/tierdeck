# Tierdeck

[Open the hardware tier list](https://aktor-lab.github.io/tierdeck/)

Compare GPUs and complete systems for local inference. Drag devices between tiers or tap a device to move it, check a source, enter a local price or save a note. Changes are saved in this browser on this device. A shared site link opens the starter board for a new visitor.

## Starter sheets

Use the model selector beside **Hardware tier list**. Each board saves separately.

- [Qwen4-35B-A3B](https://aktor-lab.github.io/tierdeck/?model=base) has buying and speed rankings, plus a Value view of reported results.
- [GLM-5.3-Flash](https://aktor-lab.github.io/tierdeck/?model=glm) uses [Unsloth’s 200 GB UD-Q4_K_XL and 109 GB UD-Q2_K_XL files](https://huggingface.co/unsloth/GLM-5.3-Flash-GGUF).
- [DeepSeek-V4.1-Flash-1214](https://aktor-lab.github.io/tierdeck/?model=deepseek) uses the [445 GB Q4_K_M and 265 GB Q2_K files from OpenferenceLabs](https://huggingface.co/OpenferenceLabs/DeepSeek-V4.1-Flash-1214-GGUF/tree/main).

GLM and DeepSeek have estimated buying orders only. Each uses 90% of nominal memory as a rough weight budget. OS, context, engine support and memory allocation limits can change what runs. Prices and capacity for the new multi-device entries cover all units. Bandwidth is per device. Splitting a model requires compatible software and interconnects. Verify your exact build before purchasing.

## Appearance

Use the display icon in the header to choose **System**, **Light** or **Dark**. System is the default and follows live browser changes. The preference stays in this browser and applies to all sheets, previews and PNGs.

## Make your own list

1. Select the model name next to **Hardware tier list**.
2. Rename the current sheet or choose **New sheet for another model**. New sheets copy the hardware and ordering. Model-specific test results and fit estimates stay on the original sheet.
3. Rank the devices. Where available, **Buying picks** and **Raw speed** keep separate orders.
4. Choose **Export**. The phone PNG has two columns. The wide PNG has six. Both use the visible devices in tier order. The title and price display can be changed for the image alone. CSV includes your notes, so review it before sharing.

## Phones and photos

Tap any device to choose a tier. On a touchscreen, drag the dotted grip to another card to reorder it or drop it on a tier letter to jump across the board. Swipe anywhere else on the card to scroll. Undo reverses moves.

Choose **Add device → Add photo** to pick an image, or paste a photo into the form. You can also drop a file on the picker. Open a custom device to change or remove its photo. Use images your browser can decode, up to 30 MB. Photos are resized locally to a maximum of 1080 pixels on the longest side and stored in IndexedDB. They appear in PNGs when Images is enabled. CSV exports and site links do not include the image files.

Boards and photos stay in the current browser profile. Clearing site data removes them. A different browser or the offline file has its own storage.

## Sources and scope

The initial board covers Qwen4-35B-A3B. Price references reflect German listings checked on December 14–15, 2026. Some older devices use unverified private asking prices. Benchmark conditions vary. See the ranking guide and individual device details for sources, settings and limitations.

Product photos and trademarks belong to their respective owners. Each device links to its photo source. The photo references are also listed in [Photo credits](CREDITS.md).

The visual theme follows [Aktor Lab](https://aktorlab.com/). Inter is included under the [SIL Open Font License](inter-license.txt).

## Run locally

Serve the repository root with `python3 -m http.server 8000` and open [localhost](http://localhost:8000/). The site uses static HTML, CSS and JavaScript. No build, backend or user account is required.
