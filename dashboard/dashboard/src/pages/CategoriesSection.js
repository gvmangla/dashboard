
// import React, { useState, useEffect } from 'react';
// import {
//   Layout,
//   Menu,
//   Card,
//   Table,
//   Button,
//   Modal,
//   Form,
//   Input,
//   InputNumber,
//   Select,
//   Space,
//   Popconfirm,
//   message,
//   Row,
//   Col,
//   Statistic,
//   Tag,
//   Tabs,
//   DatePicker,
//   Upload,
//   Switch,
//   Divider,
//   Badge,
//   Typography,
//   Drawer
// } from 'antd';
// import {
//   ShoppingCartOutlined,
//   AppstoreOutlined,
//   TagsOutlined,
//   GiftOutlined,
//   DashboardOutlined,
//   PlusOutlined,
//   EditOutlined,
//   DeleteOutlined,
//   EyeOutlined,
//   UploadOutlined,
//   DollarOutlined,
//   ShoppingOutlined,
//   UserOutlined,
//   BarChartOutlined
// } from '@ant-design/icons';
// import { categoryService, productService } from '../services';
// import { useApiEnhanced } from '../hooks/useApiEnhanced';
// import { toast } from 'react-toastify';

// const { Header, Sider, Content } = Layout;
// const { Option } = Select;
// const { TextArea } = Input;
// const { Title, Text } = Typography;
// const { TabPane } = Tabs;

// const CategoriesSection = () => {
//   const { 
//     data: list, 
//     loading, 
//     error, 
//     execute: refetchProducts 
//   } = useApiEnhanced(
//     () => categoryService.getCategories({ page: 1, limit: 10 }),
//     true // Load immediately
//   );

//   const { 
//     loading: creating, 
//     execute: createCategory 
//   } = useApiEnhanced(
//     (productData) => categoryService.createCategory(productData),
//     {immediate:false} // Don't execute on mount
//   );

//   const { 
//     loading: editing, 
//     execute: editCategory 
//   } = useApiEnhanced(
//     (id,productData) => categoryService.updateCategory(id,productData),
//     {immediate:false} // Don't execute on mount
//   );

//   const { 
//     loading: deleting, 
//     execute: deleteCategory 
//   } = useApiEnhanced(
//     (id) => categoryService.deleteCategory(id),
//     {immediate:false} // Don't execute on mount
//   );

//   const [imageUrl, setImageUrl] = useState('');
//   const [imageGalleryVisible, setImageGalleryVisible] = useState(false);
//   const [selectedImageSource, setSelectedImageSource] = useState('upload');
//   const [imageFile, setImageFile] = useState(null);
//   const [categories, setCategories] = useState([]);
//   const [modalVisible, setModalVisible] = useState(false);
//   const [editingCategory, setEditingCategory] = useState(null);
//   const [form] = Form.useForm();

//   useEffect(() => {
//     if(!loading) setCategories(list?.data)
//   }, [loading])

//   const columns = [
//     {
//       title: 'Image',
//       dataIndex: 'image',
//       key: 'image',
//       render: (image) => (
//         <img src={image?.url || 'https://via.placeholder.com/50'} alt="Product" style={{ width: 50, height: 50, objectFit: 'cover' }} />
//       ),
//     },
//     { title: 'Name', dataIndex: 'name', key: 'name' },
//     { title: 'Description', dataIndex: 'description', key: 'description' },
//     { title: 'Product Count', dataIndex: 'productCount', key: 'productCount' },
//     {
//       title: 'Actions',
//       key: 'actions',
//       render: (_, record) => (
//         <Space>
//           <Button icon={<EditOutlined />} onClick={() => handleEdit(record)} size="small">
//             Edit
//           </Button>
//           <Popconfirm
//             title="Are you sure you want to delete this category?"
//             onConfirm={() => handleDelete(record._id)}
//           >
//             <Button icon={<DeleteOutlined />} danger size="small">
//               Delete
//             </Button>
//           </Popconfirm>
//         </Space>
//       ),
//     },
//   ];

// const handleEdit = (category) => {
//   setEditingCategory(category);
  
//   // CRITICAL: Set the existing image URL for preview
//   setImageUrl(category.image?.url || '');
//   setImageFile(null); // Clear file state for edit mode
  
//   form.setFieldsValue({
//     name: category.name,
//     description: category.description
//   });
//   setModalVisible(true);
// };

//   const handleDelete = async (id) => {
//     try {
//       let res = await deleteCategory(id)
//       console.log(res,"res success delete")
//       if(!res?.success) return toast.error(res?.message)
//       setCategories(categories.filter((c) => c._id !== id));
//       toast.success('Category deleted successfully');
//     } catch (error) {
//       console.log(error,"error throw")
//       return toast.error(error?.response?.data?.message||'something went wrong!')
//     }
//   };

//   const handleImageUpload = (info) => {
//     const file = info.file.originFileObj || info.file;
    
//     // Store the actual file object
//     setImageFile(file);
    
//     // Create preview URL
//     const reader = new FileReader();
//     reader.onload = (e) => {
//       setImageUrl(e.target.result);
//     };
//     reader.readAsDataURL(file);
//   };

//   // Custom upload handler to prevent auto upload
//   const customUpload = ({ file, onSuccess }) => {
//     setTimeout(() => {
//       onSuccess("ok");
//     }, 0);
//   };

//   // FIXED: Updated submit handler with proper image handling for edit mode
//   const handleSubmit = async (values) => {
//     console.log('Form submission values:', values);
//     console.log('Current imageFile:', imageFile);
//     console.log('Current imageUrl:', imageUrl);

//     const formData = new FormData();
    
//     // Add all text fields
//     formData.append('name', values.name);
//     formData.append('description', values.description || '');

//     // CRITICAL FIX: Handle image properly for both create and edit
//     if (editingCategory) {
//       // Edit mode: only add image if user selected a new one
//       if (imageFile) {
//         formData.append('image', imageFile);
//         console.log('New image file added for edit:', imageFile.name);
//       } else {
//         console.log('No new image selected, keeping existing image');
//       }
//     } else {
//       // Create mode: add image if provided
//       if (imageFile) {
//         formData.append('image', imageFile);
//         console.log('Image file added for create:', imageFile.name);
//       }
//     }

//     // Debug FormData contents
//     console.log('FormData contents:');
//     for (let pair of formData.entries()) {
//       console.log(pair[0] + ': ', pair[1]);
//     }

//     try {
//       if (editingCategory) {
//         let res = await editCategory(editingCategory._id, formData);
//         console.log(res,"edit response");
//         if(!res?.success) return toast.error(res?.message || 'Category not able to edit');
        
//         // Update local state
//         setCategories(categories.map((c) => 
//           c._id === editingCategory._id 
//             ? { ...c, ...values, image: res?.data?.image || c.image }
//             : c
//         ));
//         toast.success('Category updated successfully');

//       } else {
//         let result = await createCategory(formData);
//         console.log(result,"result category");
//         if(!result?.success) return toast.error(result?.message || 'Failed to create category');
        
//         setCategories([...categories, result?.data]);
//         toast.success('Category added successfully');
//       }

//       // Refresh data from server
//       refetchProducts();
      
//       // Reset form and close modal
//       handleModalClose();

//     } catch (error) {
//       console.error('Error saving category:', error);
//       toast.error('Error saving category: ' + (error.message || 'Unknown error'));
//     }
//   };

//   // FIXED: Proper modal close with state cleanup
//   const handleModalClose = () => {
//     setModalVisible(false);
//     form.resetFields();
//     setEditingCategory(null);
//     setImageUrl(''); // Clear image preview
//     setImageFile(null); // Clear selected file
//   };

//   // FIXED: Proper add new handler with state cleanup
//   const handleAddNew = () => {
//     setEditingCategory(null);
//     setImageUrl(''); // Clear image preview
//     setImageFile(null); // Clear selected file
//     form.resetFields();
//     setModalVisible(true);
//   };

//   return (
//     <div>
//       <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
//         <Title level={3}>Categories Management</Title>
//         <Button
//           type="primary"
//           icon={<PlusOutlined />}
//           onClick={handleAddNew}
//         >
//           Add Category
//         </Button>
//       </div>
      
//       <Table 
//         columns={columns} 
//         dataSource={categories} 
//         loading={loading}
//         rowKey="_id"
//       />

//       <Modal
//         title={editingCategory ? 'Edit Category' : 'Add Category'}
//         visible={modalVisible}
//         onCancel={handleModalClose}
//         footer={null}
//         width={600}
//       >
//         <Form form={form} layout="vertical" onFinish={handleSubmit}>
//           <Form.Item 
//             name="name" 
//             label="Category Name" 
//             rules={[{ required: true, message: 'Please enter category name' }]}
//           >
//             <Input placeholder="Enter category name" />
//           </Form.Item>
          
//           <Form.Item label="Category Image">
//             <Tabs activeKey={selectedImageSource} onChange={setSelectedImageSource}>
//               <TabPane tab="Upload New" key="upload">
//                 <Upload
//                   name="avatar"
//                   listType="picture-card"
//                   className="avatar-uploader"
//                   showUploadList={false}
//                   customRequest={customUpload}
//                   beforeUpload={(file) => {
//                     const isImage = file.type.startsWith('image/');
//                     if (!isImage) {
//                       toast.error('You can only upload image files!');
//                       return false;
//                     }
//                     const isLt2M = file.size / 1024 / 1024 < 2;
//                     if (!isLt2M) {
//                       toast.error('Image must be smaller than 2MB!');
//                       return false;
//                     }
//                     return true;
//                   }}
//                   onChange={handleImageUpload}
//                 >
//                   {imageUrl ? (
//                     <img src={imageUrl} alt="Category" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//                   ) : (
//                     <div>
//                       <PlusOutlined />
//                       <div style={{ marginTop: 8 }}>Upload</div>
//                     </div>
//                   )}
//                 </Upload>
//               </TabPane>
//             </Tabs>
//           </Form.Item>
          
//           <Form.Item name="description" label="Description">
//             <TextArea rows={4} placeholder="Enter category description" />
//           </Form.Item>
          
//           <Form.Item>
//             <Space>
//               <Button 
//                 type="primary" 
//                 htmlType="submit"
//                 loading={creating || editing}
//               >
//                 {editingCategory ? 'Update' : 'Add'}
//               </Button>
//               <Button onClick={handleModalClose}>
//                 Cancel
//               </Button>
//             </Space>
//           </Form.Item>
//         </Form>
//       </Modal>
//     </div>
//   );
// };

// export default CategoriesSection;


import React, { useState, useEffect } from 'react';
import {
  Layout,
  Menu,
  Card,
  Table,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Space,
  Popconfirm,
  message,
  Row,
  Col,
  Statistic,
  Tag,
  Tabs,
  DatePicker,
  Upload,
  Switch,
  Divider,
  Badge,
  Typography,
  Drawer
} from 'antd';
import {
  ShoppingCartOutlined,
  AppstoreOutlined,
  TagsOutlined,
  GiftOutlined,
  DashboardOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  UploadOutlined,
  DollarOutlined,
  ShoppingOutlined,
  UserOutlined,
  BarChartOutlined
} from '@ant-design/icons';
import { categoryService, productService } from '../services';
import { useApiEnhanced } from '../hooks/useApiEnhanced';
import { toast } from 'react-toastify';

const { Header, Sider, Content } = Layout;
const { Option } = Select;
const { TextArea } = Input;
const { Title, Text } = Typography;
const { TabPane } = Tabs;

const CategoriesSection = () => {
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [total, setTotal] = useState(0);

  const { 
    data: list, 
    loading, 
    error, 
    execute: refetchProducts 
  } = useApiEnhanced(
    () => categoryService.getCategories({ page: currentPage, limit: pageSize, sort: '-createdAt' }),
    { immediate: false } // the pagination effect below drives the initial load
  );

  const { 
    loading: creating, 
    execute: createCategory 
  } = useApiEnhanced(
    (productData) => categoryService.createCategory(productData),
    {immediate:false}
  );

  const { 
    loading: editing, 
    execute: editCategory 
  } = useApiEnhanced(
    (id,productData) => categoryService.updateCategory(id,productData),
    {immediate:false}
  );

  const { 
    loading: deleting, 
    execute: deleteCategory 
  } = useApiEnhanced(
    (id) => categoryService.deleteCategory(id),
    {immediate:false}
  );

  const [imageUrl, setImageUrl] = useState('');
  const [imageGalleryVisible, setImageGalleryVisible] = useState(false);
  const [selectedImageSource, setSelectedImageSource] = useState('upload');
  const [imageFile, setImageFile] = useState(null);
  const [categories, setCategories] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [form] = Form.useForm();

  // Update categories when data loads
  useEffect(() => {
    if(!loading && list?.data) {
      setCategories(list.data);
      setTotal(list.pagination?.total ?? list.total ?? 0);
    }
  }, [loading, list]);

  // Refetch when pagination changes
  useEffect(() => {
    refetchProducts();
  }, [currentPage, pageSize]);

  const columns = [
    {
      title: 'Image',
      dataIndex: 'image',
      key: 'image',
      render: (image) => (
        <img src={image?.url || 'https://via.placeholder.com/50'} alt="Product" style={{ width: 50, height: 50, objectFit: 'cover' }} />
      ),
    },
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Description', dataIndex: 'description', key: 'description' },
    { title: 'Product Count', dataIndex: 'productCount', key: 'productCount' },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => handleEdit(record)} size="small">
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this category?"
            onConfirm={() => handleDelete(record._id)}
          >
            <Button icon={<DeleteOutlined />} danger size="small">
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleEdit = (category) => {
    setEditingCategory(category);
    setImageUrl(category.image?.url || '');
    setImageFile(null);
    
    form.setFieldsValue({
      name: category.name,
      description: category.description
    });
    setModalVisible(true);
  };

  const handleDelete = async (id) => {
    try {
      let res = await deleteCategory(id);
      console.log(res,"res success delete");
      if(!res?.success) return toast.error(res?.message);
      
      // Refresh data after delete
      await refetchProducts();
      toast.success('Category deleted successfully');
    } catch (error) {
      console.log(error,"error throw");
      return toast.error(error?.response?.data?.message||'something went wrong!');
    }
  };

  const handleImageUpload = (info) => {
    const file = info.file.originFileObj || info.file;
    setImageFile(file);
    
    const reader = new FileReader();
    reader.onload = (e) => {
      setImageUrl(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const customUpload = ({ file, onSuccess }) => {
    setTimeout(() => {
      onSuccess("ok");
    }, 0);
  };

  const handleSubmit = async (values) => {
    console.log('Form submission values:', values);
    console.log('Current imageFile:', imageFile);
    console.log('Current imageUrl:', imageUrl);

    const formData = new FormData();
    formData.append('name', values.name);
    formData.append('description', values.description || '');

    if (editingCategory) {
      if (imageFile) {
        formData.append('image', imageFile);
        console.log('New image file added for edit:', imageFile.name);
      } else {
        console.log('No new image selected, keeping existing image');
      }
    } else {
      if (imageFile) {
        formData.append('image', imageFile);
        console.log('Image file added for create:', imageFile.name);
      }
    }

    console.log('FormData contents:');
    for (let pair of formData.entries()) {
      console.log(pair[0] + ': ', pair[1]);
    }

    try {
      if (editingCategory) {
        let res = await editCategory(editingCategory._id, formData);
        console.log(res,"edit response");
        if(!res?.success) return toast.error(res?.message || 'Category not able to edit');
        toast.success('Category updated successfully');
      } else {
        let result = await createCategory(formData);
        console.log(result,"result category");
        if(!result?.success) return toast.error(result?.message || 'Failed to create category');
        toast.success('Category added successfully');

        // Newest first, so the new category lands at the top of page 1
        if (currentPage !== 1) {
          setCurrentPage(1);
          handleModalClose();
          return;
        }
      }

      // Refresh data from server
      await refetchProducts();
      handleModalClose();

    } catch (error) {
      console.error('Error saving category:', error);
      toast.error('Error saving category: ' + (error.message || 'Unknown error'));
    }
  };

  const handleModalClose = () => {
    setModalVisible(false);
    form.resetFields();
    setEditingCategory(null);
    setImageUrl('');
    setImageFile(null);
  };

  const handleAddNew = () => {
    setEditingCategory(null);
    setImageUrl('');
    setImageFile(null);
    form.resetFields();
    setModalVisible(true);
  };

  // Handle pagination change
  const handleTableChange = (pagination) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
        <Title level={3}>Categories Management</Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleAddNew}
        >
          Add Category
        </Button>
      </div>
      
      <Table 
        columns={columns} 
        dataSource={categories} 
        loading={loading}
        rowKey="_id"
        pagination={{
          current: currentPage,
          pageSize: pageSize,
          total: total,
          showSizeChanger: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`,
          pageSizeOptions: ['5', '10', '20', '50', '100']
        }}
        onChange={handleTableChange}
      />

      <Modal
        title={editingCategory ? 'Edit Category' : 'Add Category'}
        visible={modalVisible}
        onCancel={handleModalClose}
        footer={null}
        width={600}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item 
            name="name" 
            label="Category Name" 
            rules={[{ required: true, message: 'Please enter category name' }]}
          >
            <Input placeholder="Enter category name" />
          </Form.Item>
          
          <Form.Item label="Category Image">
            <Tabs activeKey={selectedImageSource} onChange={setSelectedImageSource}>
              <TabPane tab="Upload New" key="upload">
                <Upload
                  name="avatar"
                  listType="picture-card"
                  className="avatar-uploader"
                  showUploadList={false}
                  customRequest={customUpload}
                  beforeUpload={(file) => {
                    const isImage = file.type.startsWith('image/');
                    if (!isImage) {
                      toast.error('You can only upload image files!');
                      return false;
                    }
                    const isLt2M = file.size / 1024 / 1024 < 2;
                    if (!isLt2M) {
                      toast.error('Image must be smaller than 2MB!');
                      return false;
                    }
                    return true;
                  }}
                  onChange={handleImageUpload}
                >
                  {imageUrl ? (
                    <img src={imageUrl} alt="Category" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <div>
                      <PlusOutlined />
                      <div style={{ marginTop: 8 }}>Upload</div>
                    </div>
                  )}
                </Upload>
              </TabPane>
            </Tabs>
          </Form.Item>
          
          <Form.Item name="description" label="Description">
            <TextArea rows={4} placeholder="Enter category description" />
          </Form.Item>
          
          <Form.Item>
            <Space>
              <Button 
                type="primary" 
                htmlType="submit"
                loading={creating || editing}
              >
                {editingCategory ? 'Update' : 'Add'}
              </Button>
              <Button onClick={handleModalClose}>
                Cancel
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default CategoriesSection;