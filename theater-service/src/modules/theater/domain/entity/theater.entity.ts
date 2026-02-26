export class TheaterEntity {
	public constructor(
		public readonly id: string,
		public readonly name: string,
		public readonly address: string,
		public readonly createdAt: Date,
		private readonly updatedAt: Date
	) {}
}
