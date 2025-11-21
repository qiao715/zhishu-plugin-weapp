/** 请勿改动组件代码  如有疑问联系我方开发人员 */
Component({

  /**
   * 组件的属性列表
   */
  properties: {
    adCode: { // 广告位Code
      type: String,
    },
    mediaCode: { // 媒体Code
      type: String,
    },
    openId: { // 用户openid
      type: String,
    }
  },

  /**
   * 组件的初始数据
   */
  data: {
    nextAction: null,
    unitId: null,
  },
  /**
   * 组件的方法列表
   */
  methods: {
    //全屏回调
    fullScreenCallBack(e) {
      let item = e.detail.item;
      if (item.jumpType == 2) {
        let url = encodeURIComponent(item.h5Url);
        wx.navigateTo({
          url: "../plugin_webview/plugin_webview?url=" + url,
        });
      } else if (item.jumpType == 3) {
        wx.openEmbeddedMiniProgram({
          appId: item.appId,
          path: item.appPath,
        });
      } else if (item.jumpType == 6) {
        let obj = plugin.getUrlInfo(item);
        wx.navigateToMiniProgram({
          appId: obj.appId,
          path: obj.pages,
          extraData: obj.miniProData,
        });
      }
    },
    handleChange(e) {
      let item = e.detail
      if (item.status == "UNITId") {
        this.setData({
          unitId: item.unitId
        })
      }
    },
    adLoad() {
      this.setData({ nextAction: "gdtLoad" })
    },
    adError(e) {
      this.setData({ nextAction: "gdtError" })
    }
  }
})