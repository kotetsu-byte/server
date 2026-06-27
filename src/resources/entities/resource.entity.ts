import { Booking } from 'src/bookings/entities/booking.entity';
import { User } from 'src/users/entities/user.entity';
import {Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne, JoinColumn} from 'typeorm';

@Entity()
export class Resource {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => User, user => user.resources, {
        onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'managerId' })
    manager: User;

    @Column()
    managerId: number;

    @OneToMany(() => Booking, booking => booking.user)
    bookings: Booking[];

    @Column()
    name: string;

    @Column()
    type: string;

    @Column()
    description: string;
}
