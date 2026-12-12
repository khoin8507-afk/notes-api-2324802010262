const mongoose = require('mongoose');
const app = require('../src/app');
const { connectDB } = require('../src/db');

let ready;

module.exports = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    ready ??= connectDB(process.env.MONGODB_URI, 1)
      .catch((err) => {
        console.error(
          'Không kết nối được cơ sở dữ liệu:',
          err.name
        );
      })
      .finally(() => {
        ready = undefined;
      });

    await ready;
  }

  return app(req, res);
};
