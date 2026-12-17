const router = require('express').Router();
const auth = require('../middleware/auth');
const { submitAnswer, getMyResults } = require('../controllers/resultController');

router.post('/', auth, submitAnswer);
router.get('/my', auth, getMyResults);

module.exports = router;
