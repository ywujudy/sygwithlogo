// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV }) // 使用当前云环境

// 云函数入口函数
exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
// 初始化校长账号
const principalData = {
  _openid: '',           // 待绑定
  phone: '18871458537',  // 预置手机号
  password: '123456',  // 初始密码（加密）
  role: 'principal',
  name: '校长',
  bindStatus: 'bound',   // 校长账号默认已绑定
  _createTime: new Date(),
  _updateTime: new Date()
};
  return {
    event,
    openid: wxContext.OPENID,
    appid: wxContext.APPID,
    unionid: wxContext.UNIONID,
  }
}