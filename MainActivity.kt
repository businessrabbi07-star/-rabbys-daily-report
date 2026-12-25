package com.rabby.dailyreport

import android.os.Bundle
import com.getcapacitor.BridgeActivity
import com.rabby.dailyreport.ocr.OfflineOcrPlugin

class MainActivity : BridgeActivity() {
  override fun onCreate(savedInstanceState: Bundle?) {
    registerPlugin(OfflineOcrPlugin::class.java)
    super.onCreate(savedInstanceState)
  }
}
