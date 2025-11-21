
/** 请勿改动组件代码  如有疑问联系我方开发人员 */
let rewardedVideoAd = null
Component({
  /**
   * 组件的属性列表
   */
  properties: {
    adCode: { // 广告位Code
      type: String,
      value: null
    },
    mediaCode: { // 媒体Code
      type: String,
      value: null
    },
    openId: { // 用户openid
      type: String,
      value: null
    },
  },

  /**
   * 组件的初始数据
   */
  data: {
    nextAction: null
  },

  /**
   * 组件的方法列表
   */
  methods: {
    videoCallBack(e) {
      let item = e.detail.item;
      if ([4, 5, 6].includes(item.jumpType)) {
        wx.setStorageSync("advertVisitStorageSync", item);
      }
      if (item.jumpType == 1 || item.jumpType == 5) {
        let url = encodeURIComponent(item.h5Url);
        wx.navigateTo({
          url: "../plugin_webview/plugin_webview?url=" + url,
        });
      } else if (item.jumpType == 2 || item.jumpType == 6) {
        wx.openEmbeddedMiniProgram({
          appId: item.appId,
          path: item.appPath,
        });
      } else if (item.jumpType == 3 || item.jumpType == 4) {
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
    isChenkFinish(e) {
      let item = e.detail.item;
      wx.showModal({
        title: item.isFinish ? "完成" : "未完成",
        content: item.advertAdType == 1 ? "广点通激励视频" : "自有激励视频",
        showCancel: false,
        success(res) { },
      });
    },
    handleChange(e) {
      let item = e.detail
      if (item.status == "CREATE") {
        if (wx.createRewardedVideoAd) {
          rewardedVideoAd = wx.createRewardedVideoAd({
            adUnitId: item.unitId,
            multiton: true,
          });
          rewardedVideoAd.load(() => {
            this.setData({ nextAction: "onLoad" })
          })
          rewardedVideoAd.onLoad(() => {
            this.setData({ nextAction: "onLoad" })
          })
          rewardedVideoAd.onError(() => {
            this.setData({ nextAction: "onError" })
          })
          rewardedVideoAd.onClose((res) => {
            if (res && res.isEnded) {
              this.setData({ nextAction: "completed" })
            } else {
              this.setData({ nextAction: "unfinished" })
            }
          })
        }
      }
      if (item.status == "LOAD") {
        rewardedVideoAd.show((res) => { }).catch(() => {
          rewardedVideoAd.load().then(() => { rewardedVideoAd.show() })
            .catch((err) => {
              this.setData({ nextAction: "showError" })
            });
        });
      }
    },
  }
})