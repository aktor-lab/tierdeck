# Tierdeck

[Open the hardware tier list](https://aktor-lab.github.io/tierdeck/)

Compare GPUs and complete systems for local inference. Drag devices between tiers or tap a device to move it, check a source, enter a local price or save a note. Changes are saved in this browser on this device. A shared site link opens the starter board for a new visitor.

## Make your own list

1. Select the model name next to **Hardware tier list**.
2. Rename the current sheet or choose **New sheet for another model**. New sheets copy the hardware and ordering. The original Qwen test results and fit estimates stay on the original sheet.
3. Rank the devices. **Buying picks** and **Raw speed** keep separate orders.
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
