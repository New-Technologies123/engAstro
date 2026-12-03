import { useEffect, useRef } from 'react';

import Styles from './card.module.scss';

interface Option {
  label: string;
  price?: number;
}

interface InstallationCardProps {
  index?: number;
  inst: any;
  sel: Record<string, any>;
  errors: Record<string, boolean>;
  showMessage: boolean;
  validationAttempt: number;
  onChange: (field: string, value: any) => void;
  onAdd: () => void;
}

export const InstallationCard = ({
  index,
  inst,
  sel = {},
  errors = {},
  showMessage,
  validationAttempt,
  onChange,
  onAdd,
}: InstallationCardProps) => {
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (validationAttempt === 0) return;

    const firstInvalidField = cardRef.current?.querySelector<HTMLElement>('[data-invalid="true"]');
    if (!firstInvalidField) return;

    firstInvalidField.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'center',
    });
    firstInvalidField.querySelector<HTMLInputElement>('input')?.focus({ preventScroll: true });
  }, [validationAttempt]);

  const getMaxGas1Options = (): Option[] => {
    const maxGasValues: string[] = sel.max_gas || [];
    const hasSepGas = maxGasValues.length > 0 && !maxGasValues.includes('Not required');
    const isSepNotRequired = maxGasValues.length === 1 && maxGasValues[0] === 'Not required';

    if (hasSepGas) {
      return inst.max_gas_1Options.filter((option: Option) => option.label === 'Not required');
    }
    if (isSepNotRequired) {
      return inst.max_gas_1Options.filter((option: Option) => option.label !== 'Not required');
    }
    return inst.max_gas_1Options;
  };

  const getVagometer1Options = (): Option[] => {
    const hasNonSepGas = sel.max_gas_1?.length && !sel.max_gas_1.includes('Not required');
    const hasSepGas = sel.max_gas?.length && !sel.max_gas.includes('Not required');

    if (hasNonSepGas) {
      return inst.vagometer1Options.filter((option: Option) => option.label === 'Multiphase flow meter');
    }
    if (hasSepGas) {
      return inst.vagometer1Options.filter((option: Option) => option.label !== 'Multiphase flow meter');
    }
    return inst.vagometer1Options;
  };

  useEffect(() => {
    const values: string[] = sel.max_gas || [];
    const isEmpty = values.length === 0;
    const hasRealValue = values.length > 0 && !values.includes('Not required');
    const isSepNotRequired = values.length === 1 && values[0] === 'Not required';

    if (hasRealValue && sel.max_gas_1?.[0] !== 'Not required') {
      onChange('max_gas_1', ['Not required']);
    }
    if (isSepNotRequired && sel.max_gas_1?.includes('Not required')) {
      onChange('max_gas_1', sel.max_gas_1.filter((value: string) => value !== 'Not required'));
    }
    if (isEmpty && sel.max_gas_1?.[0] === 'Not required') {
      onChange('max_gas_1', []);
    }
  }, [sel.max_gas]);

  useEffect(() => {
    const values: string[] = sel.max_gas_1 || [];
    const isEmpty = values.length === 0;
    const hasRealValue = values.length > 0 && !values.includes('Not required');

    if (hasRealValue) {
      if (sel.max_gas?.[0] !== 'Not required') onChange('max_gas', ['Not required']);
      if (sel.vagometer?.[0] !== 'Not required') onChange('vagometer', ['Not required']);
      if (sel.vagometer2?.[0] !== 'Not required') onChange('vagometer2', ['Not required']);
      if (sel.vagometer1?.[0] !== 'Multiphase flow meter') {
        onChange('vagometer1', ['Multiphase flow meter']);
      }
    }
    if (isEmpty) {
      if (sel.max_gas?.length) onChange('max_gas', []);
      if (sel.vagometer?.length) onChange('vagometer', []);
      if (sel.vagometer2?.length) onChange('vagometer2', []);
      if (sel.vagometer1?.length) onChange('vagometer1', []);
    }
  }, [sel.max_gas_1]);

  const getQuantityOptions = (): Option[] => {
    if (sel.density?.[0] === 'Single-sided') {
      return inst.quantityOptions.filter((option: Option) => {
        const number = Number(option.label);
        return number >= 1 && number <= 10;
      });
    }
    if (sel.density?.[0] === 'Double-sided') {
      return inst.quantityOptions.filter((option: Option) => {
        const number = Number(option.label);
        return number >= 4 && number <= 14;
      });
    }
    return inst.quantityOptions;
  };

  useEffect(() => {
    if (!sel.quantity || !sel.density?.length) return;
    const quantity = Number(sel.quantity);
    const density = sel.density[0];
    if (density === 'Single-sided' && (quantity < 1 || quantity > 10)) onChange('quantity', null);
    if (density === 'Double-sided' && (quantity < 4 || quantity > 14)) onChange('quantity', null);
  }, [sel.density]);

  const handleToggleOption = (field: string, option: Option, numeric = false) => {
    if (numeric) {
      onChange(field, option.label);
      return;
    }
    const current: string[] = Array.isArray(sel[field]) ? sel[field] : [];
    const updated = current.includes(option.label)
      ? current.filter((value) => value !== option.label)
      : [...current, option.label];
    onChange(field, updated);
  };

  const renderField = (field: string, title: string, options: Option[], numeric = false) => {
    const hasError = Boolean(errors[field]);
    const errorId = `error-${inst.id}-${field}`;

    return (
      <fieldset
        className={`${Styles.fieldGroup} ${hasError ? Styles.fieldError : ''}`}
        data-invalid={hasError ? 'true' : undefined}
        key={field}
      >
        <legend>{title}</legend>
        <div className={Styles.options}>
          {options?.map((option) => {
            const checked = numeric
              ? sel[field] === option.label
              : (sel[field] || []).includes(option.label);
            return (
              <label className={Styles.option} key={option.label}>
                <input
                  type={numeric ? 'radio' : 'checkbox'}
                  name={`${field}-${inst.id}`}
                  checked={checked}
                  onChange={() => handleToggleOption(field, option, numeric)}
                  aria-invalid={hasError}
                  aria-describedby={hasError ? errorId : undefined}
                />
                <span>{option.label}</span>
              </label>
            );
          })}
        </div>
        {hasError && <p className={Styles.fieldMessage} id={errorId}>Select an option</p>}
      </fieldset>
    );
  };

  return (
    <article className={Styles.card} ref={cardRef}>
      <div className={Styles.cardHeader}>
        <span className={Styles.cardIndex}>{String(index ?? inst.id).padStart(2, '0')}</span>
        <div>
          <span className={Styles.cardEyebrow}>Unit configuration</span>
          <h3>{inst.name}</h3>
        </div>
      </div>

      <div className={Styles.paramsGrid}>
        {renderField('quantity', 'Number of wells', getQuantityOptions(), true)}
        {renderField('heating', 'Maximum operating pressure', inst.heatingOptions)}
        {renderField('volume', 'Liquid capacity, up to, t/day', inst.volumeOptions)}
        {renderField('density', 'Inlet piping arrangement', inst.densityOptions)}
        {renderField('max_gas', 'Gas: separation method, m³/day', inst.max_gasOptions)}
        {renderField('max_gas_1', 'Gas: non-separation method, m³/day', getMaxGas1Options())}
        {renderField('pollution', 'Inline water cut meter', inst.pollutionOptions)}
        {renderField('vagometer1', 'Liquid line flow meter', getVagometer1Options())}
        {renderField('vagometer', 'Gas line flow meter', inst.vagometerOptions)}
        {renderField('vagometer2', 'Redundant flow meter', inst.vagometer2Options)}
        {renderField('closet', 'Cabinet equipment', inst.closetOptions)}
        {renderField('fittings', 'Shut-off valves', inst.fittingsOptions)}
      </div>

      <div className={Styles.cardFooter}>
        <div className={Styles.footerCopy}>
          <p>After adding a unit, expand it to review the selected parameters.</p>
          {showMessage && (
            <p className={Styles.errorMessage} role="alert">
              Unit not added: select the highlighted parameters above.
            </p>
          )}
        </div>
        <button className={Styles.addButton} type="button" onClick={onAdd}>
          Add to estimate <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
};
