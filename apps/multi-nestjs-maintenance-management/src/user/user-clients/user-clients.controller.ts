import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  HttpException,
  NotFoundException,
  BadRequestException,
  InternalServerErrorException,
  Inject
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiCreatedResponse
} from '@nestjs/swagger';
import { UserClientsService } from './user-clients.service';
import { UserClientCreateRequestDto } from './application/ports/in/dtos/user-client-create.request.dto';
import * as useCases from './application/ports/in/use-cases';



@ApiTags('User Clients')
@Controller('user-clients')
export class UserClientsController {
constructor( 
    private readonly userClientsService: UserClientsService, 
    @Inject(useCases.USER_CLIENTS_CREATE_USE_CASE_PORT) 
    private readonly userClientCreateUseCase: useCases.UserClientCreateUseCasePort 
) {}

  @Post('create')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create a new client',
    description: 'Creates a new client with the provided data',
  })
  @ApiBody({ type: UserClientCreateRequestDto })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'The client has been successfully created',
  })
  @ApiBadRequestResponse({
    description: 'Invalid input data or client already exists',
  })
  @ApiCreatedResponse({
    description: 'Client created successfully'
  })
  async create(@Body() createUserClientDto: UserClientCreateRequestDto) {
    try {
      if (createUserClientDto.personId) {
      }

      const result = await this.userClientCreateUseCase.execute(createUserClientDto);

      return {
        status: 'success',
        data: result 
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new BadRequestException(
        error instanceof Error ? error.message : 'Error creating client' 
      );
    }
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get all clients',
    description: 'Retrieves a list of all clients',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of clients retrieved successfully',
  })
  async findAll() {
    try {
      const result = await this.userClientsService.findAll();
      return {
        status: 'success',
        data: result,
      };
    } catch (error) {
      throw new InternalServerErrorException(
        error instanceof Error ? error.message : 'Error retrieving clients',
      );
    }
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Get client by ID',
    description: 'Retrieves a client by its ID',
  })
  @ApiParam({ name: 'id', description: 'Client ID (UUID)' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Client retrieved successfully',
  })
  @ApiNotFoundResponse({
    description: 'Client not found',
  })
  async findOne(@Param('id') id: string) {
    try {
      const result = await this.userClientsService.findOne(id);
      if (!result) {
        throw new NotFoundException(`Client with ID ${id} not found`);
      }
      return {
        status: 'success',
        data: result,
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new InternalServerErrorException(
        error instanceof Error ? error.message : 'Error retrieving client',
      );
    }
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Delete client',
    description: 'Deletes a client by its ID',
  })
  @ApiParam({ name: 'id', description: 'Client ID (UUID)' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Client deleted successfully',
  })
  @ApiNotFoundResponse({
    description: 'Client not found',
  })
  async remove(@Param('id') id: string) {
    try {
      const result = await this.userClientsService.remove(id);
      if (!result) {
        throw new NotFoundException(`Client with ID ${id} not found`);
      }
      return {
        status: 'success',
        message: `Client with ID ${id} deleted successfully`,
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new InternalServerErrorException(
        error instanceof Error ? error.message : 'Error deleting client',
      );
    }
  }
}
