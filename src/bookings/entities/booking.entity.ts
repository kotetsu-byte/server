import { Resource } from 'src/resources/entities/resource.entity';
import { User } from 'src/users/entities/user.entity';
import {Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn} from 'typeorm';

@Entity()
export class Booking {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Resource, resource => resource.bookings, {
        onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'resourceId' })
    resource: User;

    @Column()
    resourceId: number;
    
    @ManyToOne(() => User, user => user.bookings, {
        onDelete: 'CASCADE',
    })
    @JoinColumn({ name: 'userId' })
    user: User;

    @Column()
    userId: number;

    @Column()
    start: Date;

    @Column()
    end: Date;

    @Column()
    purpose: string;
}
