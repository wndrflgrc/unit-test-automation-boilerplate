module.exports = {
  default: {
    paths: ['bdd/features/**/*.feature'],
    requireModule: ['ts-node/register'],
    require: ['bdd/steps/**/*.ts'],
    format: ['progress-bar', 'summary'],
  },
};
