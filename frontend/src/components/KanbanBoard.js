
import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

const columnsFromBackend = {
  'Prospecção': {
    name: 'Prospecção',
    items: [],
  },
  'Orçamento Enviado': {
    name: 'Orçamento Enviado',
    items: [],
  },
  'Em Execução': {
    name: 'Em Execução',
    items: [],
  },
  'Pós-Obra/Garantia': {
    name: 'Pós-Obra/Garantia',
    items: [],
  },
};

const KanbanBoard = () => {
  const [columns, setColumns] = useState(columnsFromBackend);

  useEffect(() => {
    axios.get(`${API_URL}/projects`)
      .then(response => {
        const projects = response.data.data;
        const newColumns = { ...columnsFromBackend };
        // Reset items
        Object.keys(newColumns).forEach(key => newColumns[key].items = []);
        // Populate items from API
        projects.forEach(project => {
          if (newColumns[project.status]) {
            newColumns[project.status].items.push(project);
          }
        });
        setColumns(newColumns);
      })
      .catch(error => {
        console.error("Error fetching projects:", error);
      });
  }, []);

  const onDragEnd = (result, columns, setColumns) => {
    if (!result.destination) return;
    const { source, destination, draggableId } = result;

    if (source.droppableId !== destination.droppableId) {
      const sourceColumn = columns[source.droppableId];
      const destColumn = columns[destination.droppableId];
      const sourceItems = [...sourceColumn.items];
      const destItems = [...destColumn.items];
      const [removed] = sourceItems.splice(source.index, 1);
      destItems.splice(destination.index, 0, removed);
      
      const newStatus = destColumn.name;
      axios.put(`${API_URL}/projects/${draggableId}/status`, { status: newStatus })
        .then(() => {
            setColumns({
                ...columns,
                [source.droppableId]: {
                    ...sourceColumn,
                    items: sourceItems,
                },
                [destination.droppableId]: {
                    ...destColumn,
                    items: destItems,
                },
            });
        })
        .catch(error => console.error("Error updating project status:", error));

    } else {
      // Not implemented: reordering within the same column
    }
  };

  return (
    <DragDropContext onDragEnd={result => onDragEnd(result, columns, setColumns)}>
      <div style={{ display: 'flex', justifyContent: 'space-between', height: '100%' }}>
        {Object.entries(columns).map(([columnId, column], index) => {
          return (
            <Droppable droppableId={columnId} key={columnId}>
              {(provided, snapshot) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  style={{
                    background: snapshot.isDraggingOver ? 'lightblue' : 'lightgrey',
                    padding: 4,
                    width: 250,
                    minHeight: 500,
                    margin: '0 8px'
                  }}
                >
                  <h5>{column.name}</h5>
                  {column.items.map((item, index) => (
                    <Draggable key={item.id} draggableId={item.id.toString()} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className="card mb-2"
                          style={{
                            userSelect: 'none',
                            ...provided.draggableProps.style,
                          }}
                        >
                            <div className="card-body">
                                <h6 className="card-title">{item.name}</h6>
                                <p className="card-text"><small>{item.description}</small></p>
                            </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          );
        })}
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;
