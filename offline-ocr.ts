import { registerPlugin } from '@capacitor/core';
export interface OcrLine { text: string; bounds?: {left:number;top:number;right:number;bottom:number} }
export interface OcrResult { text: string; lines: OcrLine[]; requiresReview: true }
interface OfflineOcrPlugin { recognize(options:{image:string}):Promise<OcrResult> }
const OfflineOcr = registerPlugin<OfflineOcrPlugin>('OfflineOcr');
export async function recognizeQcImage(dataUrl:string):Promise<OcrResult>{
  if(!dataUrl.startsWith('data:image/')) throw new Error('ছবির ফরম্যাট সঠিক নয়');
  return OfflineOcr.recognize({image:dataUrl});
}
