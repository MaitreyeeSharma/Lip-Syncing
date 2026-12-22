# Lip-Syncing and Face Enhancement

## Problem

A lip-synced clip can drift out of alignment when restored frames are reassembled at the wrong rate. Editors need to check timing before exporting a full batch.

```mermaid
flowchart LR
    N0["Consented media"] --> N1["Wav2Lip"] --> N2["GFPGAN frames"] --> N3["FFmpeg output"]
```

## Media timing audit

Use constant frame rate metadata and audio duration in seconds. Positive drift means video runs longer. The tolerance is one frame. This checks duration only.

![Media timing audit running locally with fictional input](review/preview.png)

Download the repository and open [review/index.html](review/index.html) locally. Expand **Edit input records**, change the example JSON and select **Apply changes**. Filter the table to export just the visible rows. This standalone tool processes up to 500 records in memory and has no live connection to the main application.

Run `node review/analysis.test.cjs` from the repository root to check the calculations and input validation with Node.js 22.

## Project overview

A notebook-based multimedia processing prototype exploring lip synchronization with Wav2Lip and face restoration with GFPGAN.

## Pipeline

- Supply a consented input video and an audio track.
- Generate a lip-synchronized clip using the upstream Wav2Lip model.
- Extract and enhance frames using GFPGAN.
- Reassemble enhanced frames with audio using FFmpeg.

## Repository

The historical experiment is in `Wav2Lip-GFPGAN/Wav2Lip-GFPGAN.ipynb`. It contains local-path assumptions and external model dependencies, so it is not a self-contained runnable package.

## Reproduction requirements

Install FFmpeg and obtain compatible upstream Wav2Lip and GFPGAN code/checkpoints directly from their official sources, following their dependency, model and license terms. Replace local Windows paths with your own paths and verify output using media for which you have permission.

Use this workflow only with consented or authorized media. Do not use synthetic content to misrepresent a real person's statements. Existing media provenance and redistribution rights must be verified before reuse. No quantified efficiency or production deployment claim is made here.
