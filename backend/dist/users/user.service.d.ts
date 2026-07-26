import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
export declare class UserService {
    private readonly userRepository;
    constructor(userRepository: Repository<User>);
    createUser(user: Partial<User>): Promise<User>;
    getUsers(): Promise<User[]>;
}
