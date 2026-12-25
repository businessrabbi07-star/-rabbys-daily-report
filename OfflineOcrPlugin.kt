package com.rabby.dailyreport.ocr

import android.graphics.BitmapFactory
import android.util.Base64
import com.getcapacitor.*
import com.getcapacitor.annotation.CapacitorPlugin
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.latin.TextRecognizerOptions

@CapacitorPlugin(name = "OfflineOcr")
class OfflineOcrPlugin : Plugin() {
  @PluginMethod fun recognize(call: PluginCall) {
    val raw = call.getString("image")
    if (raw.isNullOrBlank()) { call.reject("Missing image data"); return }
    try {
      val encoded = raw.substringAfter(",", raw)
      val bytes = Base64.decode(encoded, Base64.DEFAULT)
      val bitmap = BitmapFactory.decodeByteArray(bytes, 0, bytes.size)
      if (bitmap == null) { call.reject("Could not decode image"); return }
      val image = InputImage.fromBitmap(bitmap, 0)
      TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS).process(image)
        .addOnSuccessListener { result ->
          val lines = JSArray()
          result.textBlocks.forEach { block -> block.lines.forEach { line ->
            val item = JSObject(); item.put("text", line.text)
            line.boundingBox?.let { box -> val b=JSObject(); b.put("left",box.left);b.put("top",box.top);b.put("right",box.right);b.put("bottom",box.bottom);item.put("bounds",b) }
            lines.put(item)
          } }
          val out = JSObject(); out.put("text", result.text); out.put("lines", lines); out.put("requiresReview", true)
          call.resolve(out)
        }.addOnFailureListener { call.reject("OCR failed", it) }
    } catch (e: Exception) { call.reject("Invalid image data", e) }
  }
}
