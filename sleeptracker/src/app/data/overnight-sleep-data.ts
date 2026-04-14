import { SleepData } from './sleep-data';

export class OvernightSleepData extends SleepData {
	private sleepStart:Date;
	private sleepEnd:Date;

	getSleepStart(): Date { return this.sleepStart; }
	getSleepEnd(): Date { return this.sleepEnd; }

	constructor(sleepStart:Date, sleepEnd:Date) {
		super();
		this.sleepStart = sleepStart;
		this.sleepEnd = sleepEnd;
	}

	override summaryString():string {
		var sleepStart_ms = this.sleepStart.getTime();
		var sleepEnd_ms = this.sleepEnd.getTime();

		// Calculate the difference in milliseconds
		var difference_ms = sleepEnd_ms - sleepStart_ms;
		    
		// Convert to hours and minutes
		return Math.floor(difference_ms / (1000*60*60)) + " hours, " + Math.floor(difference_ms / (1000*60) % 60) + " minutes.";
	}

	override dateString():string {
		return "Night of " + this.sleepStart.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
	}

	toJSON(): object {
		return {
			id: this.id,
			loggedAt: this.loggedAt.toISOString(),
			sleepStart: this.sleepStart.toISOString(),
			sleepEnd: this.sleepEnd.toISOString()
		};
	}

	static fromJSON(obj: { id: string; loggedAt: string; sleepStart: string; sleepEnd: string }): OvernightSleepData {
		const data = new OvernightSleepData(new Date(obj.sleepStart), new Date(obj.sleepEnd));
		data.id = obj.id;
		data.loggedAt = new Date(obj.loggedAt);
		return data;
	}
}
