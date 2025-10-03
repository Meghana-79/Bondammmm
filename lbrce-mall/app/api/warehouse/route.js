// warehousesRouter.js
const express = require('express');
const router = express.Router();
const {
  getWarehouses,
  getWarehouseById,
  createWarehouse,
  updateWarehouse,
  deleteWarehouse,
  toggleWarehouseActive
} = require('./warehousesController');

router.get('/', getWarehouses);
router.get('/:id', getWarehouseById);
router.post('/', createWarehouse);
router.put('/:id', updateWarehouse);
router.delete('/:id', deleteWarehouse);
router.patch('/:id/toggle-active', toggleWarehouseActive);

module.exports = router;