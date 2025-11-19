var SaveWork = require('../models').SaveWork;

exports.create = (req, res) => {
  SaveWork.bulkCreate(req.body)
    .then((data) => {
      res.json({ data: data });
    })
    .catch((err) => {
      console.error('Error in create:', err);
      res.status(500).json({
        success: false,
        message: err.message,
      });
    });
};

exports.findall = (req, res) => {
  try {
    // XÂY DỰNG WHERE CONDITION ĐỘNG
    const whereCondition = {};

    // Chỉ thêm vào where nếu có giá trị
    if (req.query.userId) {
      whereCondition.userId = req.query.userId;
    }

    if (req.query.workId) {
      whereCondition.workId = req.query.workId;
    }

    SaveWork.findAll({ where: whereCondition })
      .then((data) => {
        res.json({
          success: true,
          data: data,
        });
      })
      .catch((err) => {
        console.error('Error in findall:', err);
        res.status(500).json({
          success: false,
          message: err.message,
        });
      });
  } catch (err) {
    console.error('Error in findall try-catch:', err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

exports.findone = (req, res) => {
  // FIX: findone nên dùng req.params.id thay vì req.body
  SaveWork.findByPk(req.params.id)
    .then((data) => {
      if (!data) {
        return res.status(404).json({
          success: false,
          message: 'SaveWork not found',
        });
      }
      res.json({
        success: true,
        data: data,
      });
    })
    .catch((err) => {
      console.error('Error in findone:', err);
      res.status(500).json({
        success: false,
        message: err.message,
      });
    });
};

exports.delete = (req, res) => {
  SaveWork.destroy({ where: { id: req.params.id } })
    .then((data) => {
      res.json({
        success: true,
        data: data,
      });
    })
    .catch((err) => {
      console.error('Error in delete:', err);
      res.status(500).json({
        success: false,
        message: err.message,
      });
    });
};

exports.update = (req, res) => {
  SaveWork.update(req.body, { where: { id: req.params.id } })
    .then((data) => {
      res.json({
        success: true,
        data: data,
      });
    })
    .catch((err) => {
      console.error('Error in update:', err);
      res.status(500).json({
        success: false,
        message: err.message,
      });
    });
};
