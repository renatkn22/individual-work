const { Schema, model } = require('mongoose');

const ZONES = ['Polissya', 'Forest-Steppe', 'Steppe', 'Carpathians', 'South'];

const varietySchema = new Schema({
  name:        { type: String, required: [true, 'Назва обовʼязкова'], trim: true },
  crop:        { type: String, required: [true, 'Культура обовʼязкова'], trim: true, index: true },
  description: { type: String, trim: true, default: '' },
  originator:  { type: String, trim: true, default: '' },
  registeredYear: { type: Number, min: 1900, max: 2100 },
  characteristics: {
    ripeningDays:      { type: Number, min: 1 },          // тривалість вегетації, днів
    yieldTonsPerHa:    { type: Number, min: 0 },          // потенційна врожайність, т/га
    heightCm:          { type: Number, min: 0 },
    frostResistance:   { type: Number, min: 1, max: 5 },  // бали 1–5
    droughtResistance: { type: Number, min: 1, max: 5 },
    diseaseResistance: [{ type: String, trim: true }]
  },
  zones: {
    type: [{ type: String, enum: { values: ZONES, message: 'Невідома зона: {VALUE}' } }],
    index: true
  }
}, { timestamps: true });

// Один і той самий сорт не дублюється в межах культури
varietySchema.index({ crop: 1, name: 1 }, { unique: true });
varietySchema.index({ name: 'text', description: 'text' });

module.exports = model('Variety', varietySchema);
module.exports.ZONES = ZONES;
