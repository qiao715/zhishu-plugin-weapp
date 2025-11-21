// index.js

Page({
  data: {
    InsertScreenFlag: false,
    IncentiveVideoFlag: false,
    FullscreenFlag: false
  },
  handleBtn1() {
    this.setData({
      InsertScreenFlag: true
    })
  },
  handleBtn2() {
    this.setData({
      IncentiveVideoFlag: true
    })
  },
  handleBtn3() {
    this.setData({
      FullscreenFlag: true
    })
  },
})
