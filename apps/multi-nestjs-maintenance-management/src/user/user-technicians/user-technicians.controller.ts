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
  InternalServerErrorException
} from '@nestjs/common';
import { 
  ApiTags, 
  ApiOperation, 
  ApiResponse, 
  ApiParam, 
  ApiBody,
  ApiBadRequestResponse,
  ApiNotFoundResponse
} from '@nestjs/swagger';
import { UserTechniciansService } from './user-technicians.service';
import { UserTechnicianCreateRequestDto } from './application/ports/in';

@ApiTags('User Technicians')
@Controller('user-technicians')
export class UserTechniciansController {
  constructor(private readonly userTechniciansService: UserTechniciansService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ 
    summary: 'Create a new technician', 
    description: 'Creates a new technician with the provided data' 
  })
  @ApiBody({ type: UserTechnicianCreateRequestDto })
  @ApiResponse({ 
    status: HttpStatus.CREATED, 
    description: 'The technician has been successfully created' 
  })
  @ApiBadRequestResponse({ 
    description: 'Invalid input data or technician already exists' 
  })
  async create(@Body() createUserTechnicianDto: UserTechnicianCreateRequestDto) {
    try {
      const result = await this.userTechniciansService.create(createUserTechnicianDto);
      return {
        status: 'success',
        data: result
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new BadRequestException(
        error instanceof Error ? error.message : 'Error creating technician'
      );
    }
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ 
    summary: 'Get all technicians', 
    description: 'Retrieves a list of all technicians' 
  })
  @ApiResponse({ 
    status: HttpStatus.OK, 
    description: 'List of technicians retrieved successfully' 
  })
  async findAll() {
    try {
      const result = await this.userTechniciansService.findAll();
      return {
        status: 'success',
        data: result
      };
    } catch (error) {
      throw new InternalServerErrorException(
        error instanceof Error ? error.message : 'Error retrieving technicians'
      );
    }
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ 
    summary: 'Get technician by ID', 
    description: 'Retrieves a technician by its ID' 
  })
  @ApiParam({ name: 'id', description: 'Technician ID' })
  @ApiResponse({ 
    status: HttpStatus.OK, 
    description: 'Technician retrieved successfully' 
  })
  @ApiNotFoundResponse({ 
    description: 'Technician not found' 
  })
  async findOne(@Param('id') id: string) {
    try {
      const result = await this.userTechniciansService.findOne(id);
      if (!result) {
        throw new NotFoundException(`Technician with ID ${id} not found`);
      }
      return {
        status: 'success',
        data: result
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new InternalServerErrorException(
        error instanceof Error ? error.message : 'Error retrieving technician'
      );
    }
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ 
    summary: 'Delete technician', 
    description: 'Deletes a technician by its ID' 
  })
  @ApiParam({ name: 'id', description: 'Technician ID' })
  @ApiResponse({ 
    status: HttpStatus.OK, 
    description: 'Technician deleted successfully' 
  })
  @ApiNotFoundResponse({ 
    description: 'Technician not found' 
  })
  async remove(@Param('id') id: string) {
    try {
      const result = await this.userTechniciansService.remove(id);
      if (!result) {
        throw new NotFoundException(`Technician with ID ${id} not found`);
      }
      return {
        status: 'success',
        message: `Technician with ID ${id} deleted successfully`
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new InternalServerErrorException(
        error instanceof Error ? error.message : 'Error deleting technician'
      );
    }
  }
}
