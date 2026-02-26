import { InjectGrpcClient } from '@lumina-cinema/common'
import { CategoryServiceClient } from '@lumina-cinema/contracts/gen/ts/category'
import { Injectable } from '@nestjs/common'
import type { ClientGrpc } from '@nestjs/microservices'
import { AbstractGrpcClient } from 'src/shared/grpc/abstract-grpc.client'

@Injectable()
export class CategoryClientGrpc extends AbstractGrpcClient<CategoryServiceClient> {
	constructor(@InjectGrpcClient('CATEGORY_PACKAGE') client: ClientGrpc) {
		super(client, 'CategoryService')
	}
}
