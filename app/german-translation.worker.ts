import { env, pipeline } from "@huggingface/transformers";

env.allowLocalModels = false;
env.backends.onnx.wasm!.numThreads = 1;

// OPUS-MT by the University of Helsinki (CC BY 4.0), using Xenova’s ONNX conversion.
// https://huggingface.co/Helsinki-NLP/opus-mt-en-de
const translator = () => pipeline("translation", "Xenova/opus-mt-en-de", {
  revision: "1ca130c44c4c5441ef16d48aae521a424ab644f7",
  dtype: "q4",
  device: "wasm",
});
let model: ReturnType<typeof translator> | undefined;

self.onmessage = async ({ data }: MessageEvent<string[]>) => {
  try {
    model ??= translator();
    const translate = await model;
    // The pipeline accepts generation overrides, but its public type requires a full config.
    const options = { max_new_tokens: 360, num_beams: 1 } as NonNullable<Parameters<typeof translate>[1]>;
    for (let start = 0; start < data.length; start += 4) {
      const source = data.slice(start, start + 4);
      const result = await translate(source, options);
      const translations = result.map((entry, index) => {
        const item = Array.isArray(entry) ? entry[0] : entry;
        return item?.translation_text || source[index];
      });
      self.postMessage({ start, translations });
    }
    self.postMessage({ done: true });
  } catch {
    model = undefined;
    self.postMessage({ failed: true });
  }
};
