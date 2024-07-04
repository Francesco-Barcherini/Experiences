import TitleRow from "_atoms/TitleRow";
import { useState } from "react";
import ListActionsRow from "_organisms/ListActionsRow";
import ListContentRow from "_organisms/ListContentRow";
import Table from "_molecules/Table";
import ExperienceGraphsRow from "_molecules/ExperienceGraphsRow";
import useAuth from "_hooks/use-auth.jsx";
import { SECTOR_DICT } from "_/common/utils";

const Experiences = ({
  experiences,
  filters,
  isLoading,
  dispatch,
  searchName,
  searchVal,
  orderVal,
  searchInOptions,
  orderByOptions,
  getNewExperiences,
  hasNext,
  tableHeader,
  graphData,
}) => {
  const [areFiltersOpened, setAreFiltersOpened] = useState(false);
  const {userOu} = useAuth();

  const toggleFilters = () => {
    setAreFiltersOpened((prev) => !prev);
  };

  const hasExperiences = experiences && experiences.length > 0;

  return (
    <div className="container-fluid">
      <TitleRow title="Esperienze" className="text-left" />
      <ListActionsRow
        className="py-1"
        subtitle="Filtra e cerca"
        searchPlaceholder="Cerca fra le esperienze..."
        searchInOptions={searchInOptions}
        orderByOptions={orderByOptions}
        updateSearchOrder={dispatch}
        orderVal={orderVal}
        searchName={searchName}
        searchVal={searchVal}
        areFiltersOpened={areFiltersOpened}
        filterClickHandler={toggleFilters}
      />
      <ListContentRow
        items={experiences}
        isLoading={isLoading}
        filters={filters}
        dispatch={dispatch}
        areFiltersOpened={areFiltersOpened}
        hasItems={hasExperiences}
        hasNext={hasNext}
        getNewItems={getNewExperiences}
        filterClickHandler={toggleFilters}
	isExpPage = {true}
      >
        <Table data={experiences} keyID="id" header={tableHeader} />
        {!isLoading && hasExperiences && <ExperienceGraphsRow data={graphData} />}
        {!isLoading && SECTOR_DICT[userOu] === "med" && (
          <div className={`row mt-1 pb-1`}>
            <h2 className="col-12"> Mappa dei laboratori </h2>
            <div class="col-md-4 text-center">
              <iframe src="https://www.google.com/maps/d/embed?mid=1N_zgOZ4dQDc_ZlfpAYPD0vmCiubvGRg&hl=it&ehbc=2E312F" width="640" height="480"></iframe>
            </div>
          </div>
          )
        }
      </ListContentRow>
    </div>
  );
};

export default Experiences;
