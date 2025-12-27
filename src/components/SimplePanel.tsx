import React from 'react';
import { PanelProps } from '@grafana/data';
import { SimpleOptions } from 'types';
import { css, cx } from '@emotion/css';
import { useStyles2, useTheme2 } from '@grafana/ui';
import { PanelDataErrorView } from '@grafana/runtime';

interface Props extends PanelProps<SimpleOptions> {}

const getStyles = (theme: any) => {
  return {
    wrapper: css`
      font-family: 'Open Sans', sans-serif;
      position: relative;
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
    `,
    card: css`
      background-color: ${theme.colors.background.secondary};
      border: 1px solid ${theme.colors.border.weak};
      border-radius: 8px;
      padding: 20px;
      text-align: center;
      box-shadow: 0 4px 8px rgba(0,0,0,0.2);
      min-width: 250px;
      transition: all 0.3s ease; /* Bonus: Animasyon */

      /* Bonus: Interactivity (Hover Effect) */
      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 16px rgba(0,0,0,0.4);
        border-color: ${theme.colors.primary.main};
      }
    `,
    nameTitle: css`
      font-size: 18px;
      font-weight: bold;
      color: ${theme.colors.text.primary};
      margin-top: 15px;
      margin-bottom: 5px;
    `,
    subText: css`
      font-size: 14px;
      color: ${theme.colors.text.secondary};
    `,
    circleContainer: css`
        margin-bottom: 10px;
        height: 120px;
        display: flex;
        align-items: center;
        justify-content: center;
    `
  };
};

export const SimplePanel: React.FC<Props> = ({ options, data, width, height, fieldConfig, id }) => {
  const theme = useTheme2();
  const styles = useStyles2(() => getStyles(theme));


  let circleRadius = 40; 
  let displayValue = 0;


  if (data.series.length > 0) {
    const series = data.series[0]; 
    const numberField = series.fields.find((f) => f.type === 'number'); 

    if (numberField) {
    
      const lastValue = numberField.values.get(numberField.values.length - 1);
      
      if (typeof lastValue === 'number') {
        displayValue = Math.round(lastValue);
       
        circleRadius = Math.min(Math.max(lastValue, 10), 55);
      }
    }
  }


  if (data.series.length === 0) {
    return <PanelDataErrorView fieldConfig={fieldConfig} panelId={id} data={data} needsStringField />;
  }

  return (
    <div
      className={cx(
        styles.wrapper,
        css`
          width: ${width}px;
          height: ${height}px;
        `
      )}
    >
      <div className={styles.card}>
        
        <div className={styles.circleContainer}>
            <svg width="120" height="120" viewBox="0 0 120 120">
                <circle 
                cx="60" cy="60" 
                r={circleRadius} 
                fill={options.circleColor || theme.colors.primary.main} 
                style={{ transition: 'r 0.5s ease' }} 
                />
            </svg>
        </div>

        
        <div className={styles.nameTitle}>Designed by Fatma Zehra Ersoy</div>
        <div className={styles.subText}>2023502111</div>
        
        <hr style={{opacity: 0.2, margin: '15px 0'}}/>
        
        
        <div className={styles.subText}>
            Current Value: <strong>{displayValue}</strong>
        </div>
        <div className={styles.subText} style={{fontSize: '11px', marginTop: '5px'}}>
            <i>{options.text}</i>
        </div>
      </div>
    </div>
  );
};