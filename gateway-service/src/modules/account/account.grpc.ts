import { InjectGrpcClient } from '@lumina-cinema/common'
import { AccountServiceClient } from '@lumina-cinema/contracts/gen/ts/account'
import { Injectable } from '@nestjs/common'
import type { ClientGrpc } from '@nestjs/microservices'
import { AbstractGrpcClient } from 'src/shared/grpc/abstract-grpc.client'

@Injectable()
export class AccountClientGrpc extends AbstractGrpcClient<AccountServiceClient> {
	constructor(@InjectGrpcClient('ACCOUNT_PACKAGE') client: ClientGrpc) {
		super(client, 'AccountService')
	}
}
