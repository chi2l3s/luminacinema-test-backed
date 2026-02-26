import { InjectGrpcClient } from '@lumina-cinema/common'
import { UsersServiceClient } from '@lumina-cinema/contracts/gen/ts/users'
import { Injectable } from '@nestjs/common'
import type { ClientGrpc } from '@nestjs/microservices'
import { AbstractGrpcClient } from 'src/shared/grpc/abstract-grpc.client'

@Injectable()
export class UsersClientGrpc extends AbstractGrpcClient<UsersServiceClient> {
	constructor(@InjectGrpcClient('USERS_PACKAGE') client: ClientGrpc) {
		super(client, 'UsersService')
	}
}
