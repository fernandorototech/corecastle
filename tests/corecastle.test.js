// tests/corecastle.test.js
/**
 * Tests for corecastle module
 */

const { corecastle } = require('../src/corecastle');

describe('corecastle', () => {
    let instance;

    beforeEach(() => {
        instance = new corecastle({ verbose: false });
    });

    test('should create instance with default config', () => {
        expect(instance).toBeDefined();
        expect(instance.timeout).toBe(30000);
        expect(instance.maxRetries).toBe(3);
    });

    test('should execute successfully', async () => {
        const result = await instance.execute();
        expect(result.success).toBe(true);
        expect(result.message).toBeTruthy();
    });

    test('should process data', async () => {
        const result = await instance.process();
        expect(result.processed).toBe(true);
    });
});
