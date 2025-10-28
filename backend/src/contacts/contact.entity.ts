import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';
import { Gender, RequestType } from '../common/enums/contact.enums';

@Entity()
export class Contact {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'enum', enum: Gender })
    gender: Gender;

    @Column()
    firstName: string;

    @Column()
    lastName: string;

    @Column()
    email: string;

    @Column({ nullable: true })
    phone?: string;

    @Column({ type: 'enum', enum: RequestType })
    requestType: RequestType;

    @Column({ type: 'text', nullable: true })
    message?: string;

    @Column({ type: 'json', nullable: true })
    availabilities?: { day: string; hour: string; minute: string }[];

    @CreateDateColumn()
    createdAt: Date;
}
