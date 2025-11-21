/** 请勿改动组件代码  如有疑问联系我方开发人员 */
Component({
  properties: {
    adCode: { // 广告位Code
      type: String,
  
    },
    mediaCode: { // 媒体Code
      type: String,
  
    },
    openId: { // 用户openid
      type: String,

    },
    openId: { // 用户openid
      type: String,

    },
    topDis: { // 定位顶部距离
      type: String,
      value: 75
    },
    leftDis: { // 定位左边距离
      type: String,
      value: 75
    },
    zindexNum: { // 悬浮红包z-index
      type: Number,
      value: 1000
    },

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
    //icon回调
    iconCallBack(e) {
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
      } else if (item.jumpType == 9) {
        wx.navigateTo({
          url: `plugin-private://${item.pluginAppId}/pages/adPage/adPage?jumpPagePicture=${item.jumpPagePicture}`,
        })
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
    adError(e) {
      this.setData({ nextAction: "gdtError" })
    }
  }
})