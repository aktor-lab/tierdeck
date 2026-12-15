# Tierdeck

[Open the hardware tier list](https://aktor-lab.github.io/tierdeck/)

Compare GPUs and complete systems for local inference. Drag devices between tiers or tap a device to move it, check a source, enter a local price or save a note. Changes are saved in this browser on this device. A shared site link opens the starter board for a new visitor.

## Starter sheets

Use the model selector beside **Hardware tier list**. Each board saves separately.

- [Qwen4-35B-A3B](https://aktor-lab.github.io/tierdeck/?model=base) has buying and speed rankings, plus a Value view of reported results.
- [GLM-5.3-Flash](https://aktor-lab.github.io/tierdeck/?model=glm) has a nominal 160 GB of weights at exactly four bits. Compact mode uses the [150 GiB EXL3 build](https://huggingface.co/Mia-AiLab/GLM-5.3-Flash-EXL3-v2-4bpw) on NVIDIA and GB10, the [177.6 GB MLX build](https://huggingface.co/pipenetwork/GLM-5.3-Flash-MLX-4bit) on Apple, and the [200 GB GGUF](https://huggingface.co/unsloth/GLM-5.3-Flash-GGUF) elsewhere. You can also select the GGUF for every device.
- [DeepSeek-V4.1-Flash-1214](https://aktor-lab.github.io/tierdeck/?model=deepseek) uses the [oQ4e reference](https://huggingface.co/mlx-community/DeepSeek-V4.1-Flash-1214-oQ4e-ngram-mtp). Of 476.8 GiB, about 188.8 GiB are sparse Engram tables. With supported SSD lookups, 288 GiB remain before runtime overhead. Alternatively, count the tables in memory. A [mixed-bit Mac example](https://huggingface.co/botdevhq/DeepSeek-V4.1-Flash-1214-MLX-256GB) uses about 201 GiB of resident weights with tables on disk.

All three sheets include a representative **DGX Spark · GB10 · 1 TB** entry for each relevant node count. It uses the NVIDIA Spark photo and the [ASUS Ascent GX10 1 TB reference price](https://geizhals.de/asus-ascent-gx10-gg0003bn-90ms0371-m00030-a3551306.html?all_offers=1&hloc=at&hloc=de). The Qwen speed result was measured on the Spark.

GLM and DeepSeek have estimated buying orders. High-end GPU systems earn credit for fast concurrent serving when core weights fit on the cards. Select a card with an orange dot for a reported result. The [Qwen benchmark](https://huggingface.co/aktor-lab/Qwen4-35B-A3B-Basalt-NVFP4) reports per-stream rates. The [GLM pair](https://huggingface.co/Mia-AiLab/GLM-5.3-Flash-EXL3-v2-4bpw) and [DeepSeek four-card setup](https://huggingface.co/brandonmusic/DeepSeek-V4.1-Flash-1214-CSF-Flare) report total throughput at each concurrency. Each run uses its own backend and settings. The fit controls do not change the reported tests.

Memory settings adjust fit labels and filters independently of your ordering. We treat advertised device capacities as GiB for planning and reserve 10% per pool. Separate host RAM defaults to 256 GB for discrete GPUs. Set **No offload** to exclude that pool. Host allocations for expert weights can be far slower than fetching sparse lookup rows. The fit estimate is a capacity check. Confirm the exact software, split, context, allocation limits and storage requirements.

The DeepSeek board includes the [DGX Station GB300](https://www.nvidia.com/en-us/products/workstations/dgx-station/) at the [Gigabyte W775 preorder price](https://buyzero.de/products/gigabyte-w775-v10-l01-nvidia-dgx-station-gb300). Its 252 GB of HBM3e and 496 GB of CPU memory have different bandwidths. The board counts only HBM toward accelerator capacity, with the included host available unless you choose **No offload**. Even the [1214 NVFP4 example](https://huggingface.co/LibertAIDAI/DeepSeek-V4.1-Flash-1214-NVFP4) needs 302.23 GiB before Engram and runtime buffers. Its placement is an estimate.

Multi-unit prices exclude cables and switches. GPU prices exclude the workstation unless you add its cost. Total capacity is shown in the table and bandwidth is per device. [Apple’s MLX tests](https://machinelearning.apple.com/research/mlx-distributed-inference) show how two Macs can use Thunderbolt 5 RDMA. Speed gains depend on the model and parallelization strategy.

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
