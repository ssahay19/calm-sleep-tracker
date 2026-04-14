import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { SleepData } from '../data/sleep-data';
import { OvernightSleepData } from '../data/overnight-sleep-data';
import { StanfordSleepinessData } from '../data/stanford-sleepiness-data';

const STORAGE_OVERNIGHT = 'sleep-overnight';
const STORAGE_SLEEPINESS = 'sleep-sleepiness';

@Injectable({
  providedIn: 'root'
})
export class SleepService {
	private static LoadDefaultData = true;
	public static AllSleepData: SleepData[] = [];
	public static AllOvernightData: OvernightSleepData[] = [];
	public static AllSleepinessData: StanfordSleepinessData[] = [];

	constructor() {
		this.init();
	}

	private async init() {
		await this.loadFromStorage();
		if (SleepService.LoadDefaultData && SleepService.AllOvernightData.length === 0 && SleepService.AllSleepinessData.length === 0) {
			this.addDefaultData();
			SleepService.LoadDefaultData = false;
			await this.saveToStorage();
		}
	}

	private addDefaultData() {
		const goToBed = new Date();
		goToBed.setDate(goToBed.getDate() - 1);
		goToBed.setHours(1, 3, 0);
		const wakeUp = new Date();
		wakeUp.setTime(goToBed.getTime() + 8 * 60 * 60 * 1000);
		this.logOvernightData(new OvernightSleepData(goToBed, wakeUp));
		const sleepinessDate = new Date();
		sleepinessDate.setDate(sleepinessDate.getDate() - 1);
		sleepinessDate.setHours(14, 38, 0);
		this.logSleepinessData(new StanfordSleepinessData(4, sleepinessDate));
		const goToBed2 = new Date();
		goToBed2.setDate(goToBed2.getDate() - 1);
		goToBed2.setHours(23, 11, 0);
		const wakeUp2 = new Date();
		wakeUp2.setTime(goToBed2.getTime() + 9 * 60 * 60 * 1000);
		this.logOvernightData(new OvernightSleepData(goToBed2, wakeUp2));
	}

	public logOvernightData(sleepData: OvernightSleepData) {
		SleepService.AllSleepData.push(sleepData);
		SleepService.AllOvernightData.push(sleepData);
		this.saveToStorage();
	}

	public logSleepinessData(sleepData: StanfordSleepinessData) {
		SleepService.AllSleepData.push(sleepData);
		SleepService.AllSleepinessData.push(sleepData);
		this.saveToStorage();
	}

	private async saveToStorage() {
		try {
			const overnightJson = SleepService.AllOvernightData.map(d => d.toJSON());
			const sleepinessJson = SleepService.AllSleepinessData.map(d => d.toJSON());
			await Preferences.set({ key: STORAGE_OVERNIGHT, value: JSON.stringify(overnightJson) });
			await Preferences.set({ key: STORAGE_SLEEPINESS, value: JSON.stringify(sleepinessJson) });
		} catch (e) {
			console.warn('Failed to save sleep data:', e);
		}
	}

	private async loadFromStorage() {
		try {
			const { value: overnightVal } = await Preferences.get({ key: STORAGE_OVERNIGHT });
			const { value: sleepinessVal } = await Preferences.get({ key: STORAGE_SLEEPINESS });
			if (overnightVal) {
				const arr = JSON.parse(overnightVal) as Array<{ id: string; loggedAt: string; sleepStart: string; sleepEnd: string }>;
				SleepService.AllOvernightData.length = 0;
				for (const o of arr) {
					SleepService.AllOvernightData.push(OvernightSleepData.fromJSON(o));
				}
			}
			if (sleepinessVal) {
				const arr = JSON.parse(sleepinessVal) as Array<{ id: string; loggedAt: string; loggedValue: number }>;
				SleepService.AllSleepinessData.length = 0;
				for (const o of arr) {
					SleepService.AllSleepinessData.push(StanfordSleepinessData.fromJSON(o));
				}
			}
			SleepService.AllSleepData.length = 0;
			SleepService.AllSleepData.push(...SleepService.AllOvernightData, ...SleepService.AllSleepinessData);
			SleepService.AllSleepData.sort((a, b) => b.loggedAt.getTime() - a.loggedAt.getTime());
		} catch (e) {
			console.warn('Failed to load sleep data:', e);
		}
	}
}
