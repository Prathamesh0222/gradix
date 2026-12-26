import { DEFAULT_DESIGN, type Design } from "@/app/store/studio";

const DATABASE = "gradix";
const STORE = "saved";

let savedImageSrc: string | null | undefined;

function openDatabase() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DATABASE, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function withStore<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => T,
): Promise<T> {
  const database = await openDatabase();
  try {
    return await new Promise<T>((resolve, reject) => {
      const transaction = database.transaction(STORE, mode);
      const result = run(transaction.objectStore(STORE));
      transaction.oncomplete = () => resolve(result);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    database.close();
  }
}

export async function saveDesign(design: Design) {
  const src = design.image?.src ?? null;
  const imageChanged = src !== savedImageSrc;
  const file =
    imageChanged && src ? await fetch(src).then((res) => res.blob()) : null;

  await withStore("readwrite", (store) => {
    store.put(design, "design");
    if (!imageChanged) return;
    if (file) store.put(file, "image");
    else store.delete("image");
  });
  savedImageSrc = src;
}

export async function loadDesign(): Promise<Design | null> {
  const requests = await withStore("readonly", (store) => ({
    design: store.get("design"),
    image: store.get("image"),
  }));
  const saved: unknown = requests.design.result;
  const file: unknown = requests.image.result;
  if (typeof saved !== "object" || saved === null) return null;

  const design = { ...DEFAULT_DESIGN, ...pickValid(saved) };
  if (!design.image || !(file instanceof Blob))
    return { ...design, image: null };

  const src = URL.createObjectURL(file);
  savedImageSrc = src;
  return { ...design, image: { ...design.image, src } };
}

function pickValid(saved: object): Partial<Design> {
  const defaults: Record<string, unknown> = { ...DEFAULT_DESIGN };
  return Object.fromEntries(
    Object.entries(saved).filter(
      ([key, value]) =>
        key in defaults &&
        typeof value === typeof defaults[key] &&
        Array.isArray(value) === Array.isArray(defaults[key]),
    ),
  );
}
