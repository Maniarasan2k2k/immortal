const { v4: uuidv4 } = require('uuid');
module.exports = function createTrace(){
return uuidv4();
}