import { InjectGrpcClient } from '@lumina-cinema/common'
import { MovieServiceClient } from '@lumina-cinema/contracts/gen/ts/movie'
import { Injectable } from '@nestjs/common'
import type { ClientGrpc } from '@nestjs/microservices'
import { AbstractGrpcClient } from 'src/shared/grpc/abstract-grpc.client'

@Injectable()
export class MovieClientGrpc extends AbstractGrpcClient<MovieServiceClient> {
	constructor(@InjectGrpcClient('MOVIE_PACKAGE') client: ClientGrpc) {
		super(client, 'MovieService')
	}
}
