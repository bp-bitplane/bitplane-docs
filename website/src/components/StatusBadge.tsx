import React from 'react';
import clsx from 'clsx';
import {STATUS_LABEL} from '@site/src/data/tools';
import styles from './StatusBadge.module.css';

export default function StatusBadge({status}: {status: keyof typeof STATUS_LABEL}) {
  return <span className={clsx(styles.badge, styles[status])}>{STATUS_LABEL[status]}</span>;
}
