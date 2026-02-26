export class MovieMapper {
	public static toMovie(entity: any) {
		if (!entity.releaseDate) return entity

		const releaseDate =
			entity.releaseDate instanceof Date
				? entity.releaseDate
				: entity.releaseDate
					? new Date(entity.releaseDate)
					: null

		const isValidDate =
			releaseDate instanceof Date && !Number.isNaN(releaseDate.getTime())

		return {
			...entity,
			releaseDate: isValidDate
				? {
						seconds: Math.floor(releaseDate.getTime() / 1000),
						nanos: (releaseDate.getTime() % 1000) * 1_000_000
					}
				: undefined
		}
	}
}
