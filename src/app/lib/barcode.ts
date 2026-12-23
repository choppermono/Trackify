// Liest einen Barcode aus einem Foto.
// Die Bibliothek "barcode-detector" macht das für uns. Sie funktioniert auf allen Handys,
// auch auf dem iPhone, wo der Browser selbst keinen Barcode-Leser eingebaut hat.
import { BarcodeDetector, prepareZXingModule } from 'barcode-detector/ponyfill';

// Die eigentliche Erkennung steckt in einer WebAssembly-Datei (zxing_reader.wasm).
// Sie liegt in unserem Projekt unter /wasm/, damit keine Anfrage an einen fremden Server geht.
// angular.json kopiert die Datei beim Bauen aus node_modules dorthin.
prepareZXingModule({
  overrides: {
    locateFile: () => new URL('wasm/zxing_reader.wasm', document.baseURI).href,
  },
});

// Der Leser sucht nur nach den Barcodes, die auf Lebensmitteln stehen: EAN-13 und EAN-8.
const leser = new BarcodeDetector({ formats: ['ean_13', 'ean_8'] });

// Gibt die Ziffern des Barcodes zurück, oder null, wenn auf dem Foto keiner zu finden ist.
export async function barcodeAusFoto(foto: File): Promise<string | null> {
  const treffer = await leser.detect(foto);
  // detect liefert eine Liste. Wir nehmen den ersten Treffer, falls es einen gibt.
  if (treffer.length === 0) return null;
  return treffer[0].rawValue;
}
