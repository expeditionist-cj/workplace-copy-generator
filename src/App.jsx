import React, { useState, useEffect } from "react";
// 只导入核心必要的 AntD 组件（避免版本兼容问题）
import {
  Select,
  Input,
  Button,
  Card,
  Space,
  Divider,
  Tag,
  message,
  Modal,
  List,
} from "antd";
import {
  CopyOutlined,
  ExportOutlined,
  StarOutlined,
  StarFilled,
  DeleteOutlined,
} from "@ant-design/icons";
import axios from "axios";
import fileDownload from "js-file-download";

const { Option } = Select;
const { TextArea } = Input; // 改用 Input.TextArea（AntD v5 更稳定）

// 极简版职场文案生成器
const WorkplaceCopyGenerator = () => {
  // 核心状态（只保留必要的）
  const [copyType, setCopyType] = useState("周报");
  const [customParams, setCustomParams] = useState("");
  const [generatedCopy, setGeneratedCopy] = useState("");
  const [loading, setLoading] = useState(false);
  const [collectionModalVisible, setCollectionModalVisible] = useState(false);
  const [collectedTemplates, setCollectedTemplates] = useState([]);

  // 读取本地收藏
  useEffect(() => {
    const saved = localStorage.getItem("workplaceCopyTemplates");
    if (saved) setCollectedTemplates(JSON.parse(saved));
  }, []);

  // 模拟AI生成（去掉复杂的接口逻辑，先保证能运行）
  const generateCopy = () => {
    if (!customParams.trim()) {
      message.warning("请输入生成要求！");
      return;
    }
    setLoading(true);
    // 纯前端模拟，不调用任何接口
    setTimeout(() => {
      const mockText = `【${copyType}】\n根据你的要求生成的文案：\n${customParams}\n\n（这是模拟生成的内容，替换接口后可显示真实AI结果）`;
      setGeneratedCopy(mockText);
      message.success("文案生成成功！");
      setLoading(false);
    }, 800);
  };

  // 复制功能
  const copyToClipboard = () => {
    if (!generatedCopy) return message.warning("暂无文案可复制");
    navigator.clipboard.writeText(generatedCopy).then(() => {
      message.success("复制成功！");
    });
  };

  // 导出TXT
  const exportToTxt = () => {
    if (!generatedCopy) return message.warning("暂无文案可导出");
    const fileName = `${copyType}_${Date.now()}.txt`;
    fileDownload(generatedCopy, fileName);
    message.success("导出成功！");
  };

  // 收藏模板
  const collectTemplate = () => {
    if (!customParams) return message.warning("请输入参数后收藏");
    const isExist = collectedTemplates.some(
      (item) => item.type === copyType && item.params === customParams
    );
    if (isExist) return message.info("该模板已收藏");

    const newTemplate = {
      id: Date.now(),
      type: copyType,
      params: customParams,
      time: new Date().toLocaleString(),
    };
    const newList = [...collectedTemplates, newTemplate];
    setCollectedTemplates(newList);
    localStorage.setItem("workplaceCopyTemplates", JSON.stringify(newList));
    message.success("收藏成功！");
  };

  // 删除收藏
  const deleteTemplate = (id) => {
    const newList = collectedTemplates.filter((item) => item.id !== id);
    setCollectedTemplates(newList);
    localStorage.setItem("workplaceCopyTemplates", JSON.stringify(newList));
    message.success("删除成功！");
  };

  // 使用收藏模板
  const useTemplate = (item) => {
    setCopyType(item.type);
    setCustomParams(item.params);
    setCollectionModalVisible(false);
    message.info("已加载收藏的模板");
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "15px",
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
      }}
    >
      {/* 核心卡片（简化所有属性） */}
      <Card
        title="职场批量文案生成器"
        style={{ borderRadius: "8px", boxShadow: "0 2px 8px #eee" }}
      >
        {/* 文案类型选择 */}
        <div style={{ marginBottom: "15px" }}>
          <div style={{ marginBottom: "8px", fontWeight: "bold" }}>
            文案类型：
          </div>
          <Select
            value={copyType}
            onChange={setCopyType}
            style={{ width: "100%" }}
          >
            <Option value="周报">周报</Option>
            <Option value="邮件">邮件</Option>
            <Option value="朋友圈">朋友圈</Option>
            <Option value="短视频脚本">短视频脚本</Option>
            <Option value="会议纪要">会议纪要</Option>
          </Select>
        </div>

        {/* 参数输入 */}
        <div style={{ marginBottom: "15px" }}>
          <div style={{ marginBottom: "8px", fontWeight: "bold" }}>
            生成要求：
          </div>
          <TextArea
            placeholder={`请输入${copyType}的生成要求，例如：周报需包含本周完成的3个核心任务、下周计划`}
            value={customParams}
            onChange={(e) => setCustomParams(e.target.value)}
            rows={4}
            style={{ width: "100%" }}
          />
        </div>

        {/* 操作按钮 */}
        <Space style={{ marginBottom: "20px" }} wrap>
          <Button type="primary" onClick={generateCopy} loading={loading}>
            生成文案
          </Button>
          <Button icon={<StarOutlined />} onClick={collectTemplate}>
            收藏模板
          </Button>
          <Button
            icon={<StarFilled />}
            onClick={() => setCollectionModalVisible(true)}
          >
            我的收藏
          </Button>
        </Space>

        <Divider />

        {/* 结果展示 */}
        <div style={{ marginBottom: "15px" }}>
          <div style={{ marginBottom: "8px", fontWeight: "bold" }}>
            生成结果：
          </div>
          <TextArea
            value={generatedCopy}
            readOnly
            rows={8}
            style={{ width: "100%", backgroundColor: "#fafafa" }}
            placeholder="生成的文案将显示在这里..."
          />
        </div>

        {/* 结果操作按钮 */}
        <Space style={{ display: "flex", justifyContent: "flex-end" }}>
          <Button
            icon={<CopyOutlined />}
            onClick={copyToClipboard}
            disabled={!generatedCopy}
          >
            复制文案
          </Button>
          <Button
            icon={<ExportOutlined />}
            onClick={exportToTxt}
            disabled={!generatedCopy}
          >
            导出TXT
          </Button>
        </Space>
      </Card>

      {/* 收藏弹窗（极简版） */}
      <Modal
        title="我的收藏模板"
        open={collectionModalVisible}
        onCancel={() => setCollectionModalVisible(false)}
        footer={
          <Button onClick={() => setCollectionModalVisible(false)}>关闭</Button>
        }
        width={500}
      >
        <List
          dataSource={collectedTemplates}
          emptyText="暂无收藏的模板"
          renderItem={(item) => (
            <List.Item
              actions={[
                <Button type="link" onClick={() => useTemplate(item)}>
                  使用
                </Button>,
                <Button
                  type="link"
                  danger
                  onClick={() => deleteTemplate(item.id)}
                >
                  删除
                </Button>,
              ]}
            >
              <Tag color="blue">{item.type}</Tag>
              <span style={{ marginLeft: "8px" }}>
                {item.params.substring(0, 30)}...
              </span>
              <div style={{ fontSize: "12px", color: "#999" }}>
                收藏时间：{item.time}
              </div>
            </List.Item>
          )}
        />
      </Modal>
    </div>
  );
};

export default WorkplaceCopyGenerator;
