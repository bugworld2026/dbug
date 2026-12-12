const path = require('path');
const { ContainerModule } = require('@theia/core/shared/inversify');

module.exports = new ContainerModule(bind => {
    const backendMain = require(path.resolve(__dirname, '../../../tiangan-core/lib/backend/main.js'));
    backendMain.start();
});
