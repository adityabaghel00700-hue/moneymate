module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  testPathIgnorePatterns: ["/node_modules/"],
  globals: {
    "ts-jest": {
      tsconfig: {
        strict: true,
        esModuleInterop: true,
        module: "commonjs",
        target: "es2019",
        moduleResolution: "node",
        baseUrl: ".",
        paths: { "@/*": ["src/*"] },
      },
    },
  },
};
