import { Controller, Post, Body, Get } from '@nestjs/common';
import { ContactsService } from './contacts.service';
import { CreateContactDto } from './dto/create-contact.dto';

@Controller('api/contacts')
export class ContactsController {
    constructor(private readonly contactsService: ContactsService) { }

    @Post()
    async createContact(@Body() createContactDto: CreateContactDto) {
        return this.contactsService.createContact(createContactDto);
    }

    @Get()
    async getAllContacts() {
        return this.contactsService.getAllContacts();
    }

}
