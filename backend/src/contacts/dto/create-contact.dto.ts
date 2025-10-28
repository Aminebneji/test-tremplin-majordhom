import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { Gender, RequestType } from '../../common/enums/contact.enums';

class AvailabilityDto {
    @IsString()
    day: string;

    @IsString()
    hour: string;

    @IsString()
    minute: string;
}

export class CreateContactDto {
    @IsEnum(Gender)
    gender: Gender;

    @IsString()
    @IsNotEmpty()
    firstName: string;

    @IsString()
    @IsNotEmpty()
    lastName: string;

    @IsEmail()
    email: string;

    @IsOptional()
    @IsString()
    phone?: string;

    @IsEnum(RequestType)
    requestType: RequestType;

    @IsOptional()
    @IsString()
    message?: string;

    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => AvailabilityDto)
    availabilities?: AvailabilityDto[];
}
