import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ schema: 'sdlc', name: 'pr_validation' })
export class PrValidationModel {
  @PrimaryGeneratedColumn()
  id?: number;

  @Column({ type: 'varchar', length: 60, nullable: true, name: 'repository_name' })
  repositoryName?: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  reviewer?: string | null;

  @Column({ type: 'varchar', length: 25, nullable: true })
  publisher?: string;

  @Column({ type: 'varchar', length: 50, nullable: true, name: 'origin_branch' })
  originBranch?: string;

  @Column({ type: 'varchar', length: 50, nullable: true, name: 'target_branch' })
  targetBranch?: string;

  @Column({ type: 'boolean', nullable: true, name: 'merged' })
  merged?: boolean | null;

  @Column({ type: 'timestamp', nullable: true, name: 'validation_created_at' })
  validationCreatedAt?: Date;

  @Column({ type: 'timestamp', nullable: true, name: 'pr_created_at' })
  prCreatedAt?: Date;

  @Column({ type: 'timestamp', nullable: true, name: 'pr_reviewed_at' })
  prReviewedAt?: Date | null;

  @Column({ type: 'integer', nullable: true, name: 'standard_score' })
  standardScore?: number;

  @Column({ type: 'integer', nullable: true, name: 'standard_total' })
  standardTotal?: number;

  @Column({ type: 'float', nullable: true, name: 'standard_percentage' })
  standardPercentage?: number;

  @Column({ type: 'integer', nullable: true, name: 'standard_score_pr' })
  standardScorePr?: number | null;

  @Column({ type: 'integer', nullable: true, name: 'standard_total_pr' })
  standardTotalPr?: number | null;

  @Column({ type: 'float', nullable: true, name: 'standard_percentage_pr' })
  standardPercentagePr?: number | null;

  @Column({ type: 'varchar', length: 10, nullable: true })
  technology?: string;

  @Column({ type: 'varchar', length: 10, nullable: true, name: 'p_language' })
  pLanguage?: string;

  @Column({ type: 'integer', nullable: true, name: 'pr_number' })
  prNumber?: number;

  @Column({ type: 'text', nullable: true, name: 'pr_comment' })
  prComment?: string | null;

  @Column({ nullable: true, name: 'doc_synchronized' })
  docSynchronized?: boolean;

  @Column({ nullable: true, name: 'unit_test_executed' })
  unitTestExecuted?: boolean;

  @Column({ nullable: true, name: 'unit_test_score' })
  unitTestScore?: number;

  @Column({ nullable: true })
  status: string;

  @Column({ nullable: true, name: 'transaction_id' })
  transactionId: string;
}

