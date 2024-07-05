import TitleRow from "_atoms/TitleRow";
import SubTitle from "_atoms/SubTitle";
import SelectInput from "_atoms/SelectInput";
import styles from "./index.module.css";
import TextButton from "_atoms/TextButton";
import useAuth from "_/hooks/use-auth";
import { SECTOR_DICT } from "_/common/utils";

const ActivityEditor = ({
  inputValue,
  onInputValueChange,
  options,
  onClickHandler,
}) => {
  const { userOu } = useAuth();

  return (
    <div className={`container-fluid ${styles["container-fluid"]}`}>
      <div className={`${styles.index}`}>
        <TitleRow title="Aggiungi un'attività!" />
        <SubTitle text="Cominciamo" />
        <label>Seleziona il tipo di attività</label>
        <SelectInput
          value={inputValue}
          onChange={onInputValueChange}
          options={SECTOR_DICT[userOu] === "med" ? options : options.slice(0, -1)}
          className={styles.select}
        />
        <TextButton className="mt-1 mr-2" onClick={onClickHandler}>
          Avanti
        </TextButton>
      </div>
    </div>
  );
};

export default ActivityEditor;
