const fs = require('fs');
const path = require('path');

module.exports = function (ctx) {
    const platformRoot = path.join(ctx.opts.projectRoot, 'platforms', 'android');
    const wrapperPath = path.join(platformRoot, 'gradle', 'wrapper', 'gradle-wrapper.properties');

    if (!fs.existsSync(wrapperPath)) {
        console.warn('[Gradle Hook] gradle-wrapper.properties not found.');
        return;
    }

    let content = fs.readFileSync(wrapperPath, 'utf-8');
    const gradleUrl = 'distributionUrl=https\\://services.gradle.org/distributions/gradle-8.9-all.zip';

    if (content.includes('distributionUrl=')) {
        content = content.replace(/distributionUrl=.*/g, gradleUrl);
    } else {
        content += '\n' + gradleUrl + '\n';
    }

    fs.writeFileSync(wrapperPath, content, 'utf-8');
    console.log('[Gradle Hook] Set Gradle version to 8.9.0');
};