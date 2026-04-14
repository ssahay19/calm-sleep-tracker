import { OvernightSleepData } from './overnight-sleep-data';

describe('OvernightSleepData', () => {
  it('should create an instance', () => {
    const start = new Date('2024-01-01T23:00:00');
    const end = new Date('2024-01-02T07:00:00');
    expect(new OvernightSleepData(start, end)).toBeTruthy();
  });
});
