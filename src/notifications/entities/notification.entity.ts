import {Entity, PrimaryGeneratedColumn, Column} from 'typeorm';

@Entity()
export class Notification {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    managerId: number;

    @Column()
    type: string;

    @Column()
    text: string;

    @Column()
    createdAt: Date;
}
