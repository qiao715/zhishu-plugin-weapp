/** 请勿改动组件代码  如有疑问联系我方开发人员 */
const plugin = requirePlugin('zsPlugin')
let interstitialAd = null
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
    },
    width: { // 宽度
      type: String,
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
    videoCallBack(e) {
      let item = e.detail.item;
      if ([4, 5, 6].includes(item.jumpType)) {
        wx.setStorageSync("advertVisitStorageSync", item);
      }
      if (item.jumpType == 1 || item.jumpType == 5) {
        let url = encodeURIComponent(item.h5Url);
        wx.navigateTo({
          //需创建一个webview页面，供h5页面跳转，页面名称可自定义，但需与此处跳转匹配。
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
    handleChange(e) {
      let item = e.detail
      if (item.status == "UNITId") {
        this.setData({
          unitId: item.unitId
        })
      }
      if (item.status == "CREATE") {
        if (wx.createInterstitialAd) {
          interstitialAd = wx.createInterstitialAd({
            adUnitId: item.unitId
          })
          interstitialAd.onLoad((res) => {
            this.setData({ nextAction: "onLoad" })
          })
          interstitialAd.show((res) => { }).catch((err) => {
            this.setData({ nextAction: "onShow" })
          })
          interstitialAd.onError((err) => {
            this.setData({ nextAction: "onError" })
          })
          interstitialAd.onClose(() => {
            this.setData({ nextAction: "onClose" })
          })
        } else {
          this.setData({ nextAction: "noCreateInterstitialAd" })
        }
      }
      if (item.status == "INSERTCLICK") {
        let { item, params } = e.detail;
        if (item.isShowModal) {
          wx.showModal({
            title: item.alertText || "支付完成",
            content: item.alertContent || "",
            showCancel: item.alertCancel || false,
            confirmText: item.alertConfirmButtonContent || "确认",
            success: (res) => {
              if (res.confirm) {
                plugin.clickGlobaldataRecord(params);
                this.jumpTo(item, params);
              }
            },
            fail() {
              plugin.exposureFail(params, 3)
            }
          });
        } else {
          this.jumpTo(item, params);
        }
      }
    },
    adError(e) {
      this.setData({ nextAction: "gdtError" })
    },
    adLoad() {
      this.setData({ nextAction: "gdtLoad" })
    },
    //跳转方法
    jumpTo(item, params) {
      if (item.jumpType == 1) {
        let url = encodeURIComponent(item.h5Url);
        wx.navigateTo({
          url: "../plugin_webview/plugin_webview?url=" + url,
        });
      } else if (item.jumpType == 2) {
        wx.openEmbeddedMiniProgram({
          appId: item.appId,
          path: item.appPath,
          fail(err) {
            plugin.exposureFail(params, 2)
          }
        });
      } else if (item.jumpType == 3) {
        let obj = plugin.getUrlInfo(item);
        wx.navigateToMiniProgram({
          appId: obj.appId,
          path: obj.pages,
          extraData: obj.miniProData,
          fail(err) {
            plugin.exposureFail(params, 1)
          }
        });
      } else if (item.jumpType == 9) {
        wx.navigateTo({
          url: `plugin-private://${item.pluginAppId}/pages/adPage/adPage?jumpPagePicture=${item.jumpPagePicture}`,
        })
      }
    },
  }
})