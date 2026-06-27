import { Booking } from 'src/bookings/entities/booking.entity';
import { Resource } from 'src/resources/entities/resource.entity';
import {Entity, PrimaryGeneratedColumn, Column, Unique, OneToMany} from 'typeorm';

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @OneToMany(() => Booking, booking => booking.user)
    bookings: Booking[];

    @OneToMany(() => Resource, resource => resource.manager)
    resources: Resource[];

    @Column({unique: true})
    username: string;

    @Column()
    password: string;

    @Column()
    role: string;
}
