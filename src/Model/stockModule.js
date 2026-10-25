import mongoose from "./index.js";

const stockSchema = new mongoose.Schema({

  fullSleeve: { type: Number, default: 0 },
  fiSleeve: { type: Number, default: 0 },
  halfSleeve: { type: Number, default: 0 },
  collar: { type: Number, default: 0 },
  hoodie: { type: Number, default: 0 },
  tinTin: { type: Number, default: 0 },
  fourWay: { type: Number, default: 0 },
  cargo: { type: Number, default: 0 },
  lpCuff: { type: Number, default: 0 },
  lpDower: { type: Number, default: 0 },
  creep: { type: Number, default: 0 },
  baggy: { type: Number, default: 0 },

  fourWayShorts: { type: Number, default: 0 },
  tinTinShorts: { type: Number, default: 0 },

  lpHigh: { type: Number, default: 0 },
  paper: { type: Number, default: 0 },
  jeans: { type: Number, default: 0 },
  cotton:{ type: Number, default: 0 },
  creepShorts: { type: Number, default: 0 },

  mTsCmb: { type: Number, default: 0 },
  lTsCmb: { type: Number, default: 0 },
  xlTsCmb: { type: Number, default: 0 },
  xxlTsCmb: { type: Number, default: 0 },

  lCmb: { type: Number, default: 0 },
  xlCmb: { type: Number, default: 0 },
  xxlCmb: { type: Number, default: 0 },


  lTpCmb: { type: Number, default: 0 },
  xlTpCmb: { type: Number, default: 0 },
  xxlTpCmb: { type: Number, default: 0 }

},
{
  collection: "stock",
  versionKey: false
});

const stockModel = mongoose.model("Stock", stockSchema);

export default stockModel;
