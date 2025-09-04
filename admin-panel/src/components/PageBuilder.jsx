import React, { useState, useCallback } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Type, 
  Image, 
  Video, 
  Star, 
  MessageSquare, 
  ShoppingCart, 
  Plus,
  Trash2,
  Edit,
  Save,
  Eye,
  GripVertical
} from 'lucide-react';

const COMPONENT_TYPES = {
  TEXT: 'text',
  IMAGE: 'image',
  VIDEO: 'video',
  TESTIMONIAL: 'testimonial',
  CTA: 'cta',
  FAQ: 'faq',
  PRODUCT: 'product'
};

const componentLibrary = [
  {
    type: COMPONENT_TYPES.TEXT,
    name: 'Text Block',
    icon: Type,
    defaultProps: {
      title: 'Your Title Here',
      content: 'Add your content here. You can write about your products, services, or any information you want to share.',
      alignment: 'left'
    }
  },
  {
    type: COMPONENT_TYPES.IMAGE,
    name: 'Image',
    icon: Image,
    defaultProps: {
      src: '/api/placeholder/600/400',
      alt: 'Image description',
      caption: 'Image caption'
    }
  },
  {
    type: COMPONENT_TYPES.VIDEO,
    name: 'Video',
    icon: Video,
    defaultProps: {
      src: '',
      title: 'Video Title',
      description: 'Video description'
    }
  },
  {
    type: COMPONENT_TYPES.TESTIMONIAL,
    name: 'Testimonial',
    icon: MessageSquare,
    defaultProps: {
      name: 'Customer Name',
      rating: 5,
      review: 'This is an amazing product! I highly recommend it.',
      location: 'City, Country'
    }
  },
  {
    type: COMPONENT_TYPES.CTA,
    name: 'Call to Action',
    icon: ShoppingCart,
    defaultProps: {
      title: 'Ready to Order?',
      description: 'Get your premium Sidr honey today!',
      buttonText: 'Order Now',
      buttonLink: '/shop'
    }
  },
  {
    type: COMPONENT_TYPES.FAQ,
    name: 'FAQ Item',
    icon: MessageSquare,
    defaultProps: {
      question: 'Frequently asked question?',
      answer: 'Answer to the frequently asked question.'
    }
  }
];

const DraggableComponent = ({ component, onEdit, onDelete, index, moveComponent }) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'component',
    item: { index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: 'component',
    hover: (draggedItem) => {
      if (draggedItem.index !== index) {
        moveComponent(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  });

  const renderComponent = () => {
    switch (component.type) {
      case COMPONENT_TYPES.TEXT:
        return (
          <div className={`text-${component.props.alignment}`}>
            <h3 className="text-lg font-semibold mb-2">{component.props.title}</h3>
            <p className="text-gray-600">{component.props.content}</p>
          </div>
        );
      
      case COMPONENT_TYPES.IMAGE:
        return (
          <div className="text-center">
            <img 
              src={component.props.src} 
              alt={component.props.alt}
              className="w-full h-48 object-cover rounded-lg mb-2"
            />
            {component.props.caption && (
              <p className="text-sm text-gray-500">{component.props.caption}</p>
            )}
          </div>
        );
      
      case COMPONENT_TYPES.TESTIMONIAL:
        return (
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center mb-2">
              {[...Array(component.props.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
              ))}
            </div>
            <p className="text-gray-700 mb-3">"{component.props.review}"</p>
            <div className="text-sm">
              <p className="font-semibold">{component.props.name}</p>
              <p className="text-gray-500">{component.props.location}</p>
            </div>
          </div>
        );
      
      case COMPONENT_TYPES.CTA:
        return (
          <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white p-6 rounded-lg text-center">
            <h3 className="text-xl font-bold mb-2">{component.props.title}</h3>
            <p className="mb-4">{component.props.description}</p>
            <Button className="bg-white text-amber-600 hover:bg-gray-100">
              {component.props.buttonText}
            </Button>
          </div>
        );
      
      case COMPONENT_TYPES.FAQ:
        return (
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-semibold mb-2">{component.props.question}</h4>
            <p className="text-gray-600">{component.props.answer}</p>
          </div>
        );
      
      default:
        return <div>Unknown component type</div>;
    }
  };

  return (
    <div
      ref={(node) => drag(drop(node))}
      className={`relative group border-2 border-dashed border-gray-200 rounded-lg p-4 mb-4 cursor-move ${
        isDragging ? 'opacity-50' : ''
      } hover:border-amber-400 transition-colors`}
    >
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="flex space-x-1">
          <Button
            size="sm"
            variant="outline"
            onClick={() => onEdit(index)}
            className="h-6 w-6 p-0"
          >
            <Edit className="w-3 h-3" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onDelete(index)}
            className="h-6 w-6 p-0 text-red-600 hover:text-red-700"
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
      </div>
      
      <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <GripVertical className="w-4 h-4 text-gray-400" />
      </div>
      
      <Badge variant="outline" className="absolute top-2 left-8 text-xs">
        {componentLibrary.find(c => c.type === component.type)?.name}
      </Badge>
      
      <div className="mt-6">
        {renderComponent()}
      </div>
    </div>
  );
};

const ComponentLibraryItem = ({ component }) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'new-component',
    item: { componentType: component.type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const Icon = component.icon;

  return (
    <div
      ref={drag}
      className={`p-3 border border-gray-200 rounded-lg cursor-move hover:border-amber-400 transition-colors ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <div className="flex items-center space-x-2">
        <Icon className="w-4 h-4 text-gray-600" />
        <span className="text-sm font-medium">{component.name}</span>
      </div>
    </div>
  );
};

const DropZone = ({ onDrop, children }) => {
  const [{ isOver }, drop] = useDrop({
    accept: 'new-component',
    drop: (item) => {
      onDrop(item.componentType);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div
      ref={drop}
      className={`min-h-96 p-4 border-2 border-dashed rounded-lg transition-colors ${
        isOver ? 'border-amber-400 bg-amber-50' : 'border-gray-300'
      }`}
    >
      {children}
      {isOver && (
        <div className="text-center text-amber-600 font-medium">
          Drop component here
        </div>
      )}
    </div>
  );
};

const PageBuilder = () => {
  const [components, setComponents] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editingProps, setEditingProps] = useState({});

  const addComponent = useCallback((componentType) => {
    const componentTemplate = componentLibrary.find(c => c.type === componentType);
    if (componentTemplate) {
      const newComponent = {
        id: Date.now(),
        type: componentType,
        props: { ...componentTemplate.defaultProps }
      };
      setComponents(prev => [...prev, newComponent]);
    }
  }, []);

  const moveComponent = useCallback((fromIndex, toIndex) => {
    setComponents(prev => {
      const newComponents = [...prev];
      const [movedComponent] = newComponents.splice(fromIndex, 1);
      newComponents.splice(toIndex, 0, movedComponent);
      return newComponents;
    });
  }, []);

  const deleteComponent = (index) => {
    setComponents(prev => prev.filter((_, i) => i !== index));
  };

  const editComponent = (index) => {
    setEditingIndex(index);
    setEditingProps({ ...components[index].props });
  };

  const saveEdit = () => {
    if (editingIndex !== null) {
      setComponents(prev => prev.map((comp, i) => 
        i === editingIndex ? { ...comp, props: editingProps } : comp
      ));
      setEditingIndex(null);
      setEditingProps({});
    }
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditingProps({});
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Page Builder</h1>
            <p className="text-gray-600">Drag and drop components to build your pages</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline">
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            <Button>
              <Save className="w-4 h-4 mr-2" />
              Save Page
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Component Library */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Components</CardTitle>
                <CardDescription>Drag components to the canvas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {componentLibrary.map((component, index) => (
                    <ComponentLibraryItem key={index} component={component} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Canvas */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Canvas</CardTitle>
                <CardDescription>Build your page here</CardDescription>
              </CardHeader>
              <CardContent>
                <DropZone onDrop={addComponent}>
                  {components.length === 0 ? (
                    <div className="text-center text-gray-500 py-12">
                      <Plus className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <p>Drag components from the library to start building</p>
                    </div>
                  ) : (
                    components.map((component, index) => (
                      <DraggableComponent
                        key={component.id}
                        component={component}
                        index={index}
                        onEdit={editComponent}
                        onDelete={deleteComponent}
                        moveComponent={moveComponent}
                      />
                    ))
                  )}
                </DropZone>
              </CardContent>
            </Card>
          </div>

          {/* Properties Panel */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Properties</CardTitle>
                <CardDescription>
                  {editingIndex !== null ? 'Edit component properties' : 'Select a component to edit'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {editingIndex !== null ? (
                  <div className="space-y-4">
                    {Object.entries(editingProps).map(([key, value]) => (
                      <div key={key}>
                        <label className="block text-sm font-medium mb-1 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </label>
                        {key === 'content' || key === 'description' || key === 'answer' || key === 'review' ? (
                          <Textarea
                            value={value}
                            onChange={(e) => setEditingProps(prev => ({
                              ...prev,
                              [key]: e.target.value
                            }))}
                            className="w-full"
                          />
                        ) : key === 'rating' ? (
                          <Input
                            type="number"
                            min="1"
                            max="5"
                            value={value}
                            onChange={(e) => setEditingProps(prev => ({
                              ...prev,
                              [key]: parseInt(e.target.value)
                            }))}
                            className="w-full"
                          />
                        ) : (
                          <Input
                            value={value}
                            onChange={(e) => setEditingProps(prev => ({
                              ...prev,
                              [key]: e.target.value
                            }))}
                            className="w-full"
                          />
                        )}
                      </div>
                    ))}
                    <div className="flex space-x-2">
                      <Button onClick={saveEdit} size="sm">Save</Button>
                      <Button onClick={cancelEdit} variant="outline" size="sm">Cancel</Button>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">
                    Click the edit button on any component to modify its properties.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DndProvider>
  );
};

export default PageBuilder;

