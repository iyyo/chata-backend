import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Session } from './session.entity';

@Entity('messages')
export class Message {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'session_id' })
  @Index()
  sessionId: string;

  @ManyToOne(() => Session, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'session_id' })
  session: Session;

  @Column({ type: 'text' })
  content: string;

  @Column({ length: 20, default: 'user' })
  type: string; // 'user' | 'assistant' | 'system'

  @Column({ type: 'text', nullable: true })
  reasoning: string;

  @CreateDateColumn({ name: 'created_at' })
  timestamp: Date;
}
