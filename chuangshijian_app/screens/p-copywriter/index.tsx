

import React, { useState, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import styles from './styles';

interface TitleSuggestion {
  id: string;
  title: string;
  type: string;
  description: string;
}

interface TemplateOption {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  content: string;
}

const CopywriterScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const projectId = params.projectId || 'default';

  // 状态管理
  const [titleInputText, setTitleInputText] = useState('');
  const [selectedTitles, setSelectedTitles] = useState<string[]>([]);
  const [isGeneratingTitles, setIsGeneratingTitles] = useState(false);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);
  const [templateContentText, setTemplateContentText] = useState('');
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);
  const [customKeywordInput, setCustomKeywordInput] = useState('');

  // 预设数据
  const titleSuggestions: TitleSuggestion[] = [
    {
      id: '1',
      title: '爆款美食探店！这家店竟然藏着这样的惊喜',
      type: '疑问式标题',
      description: '高吸引力',
    },
    {
      id: '2',
      title: '3分钟学会！在家也能做出餐厅级别的美食',
      type: '数字式标题',
      description: '实用价值',
    },
    {
      id: '3',
      title: '吃货必看！这家小店凭什么火遍全网',
      type: '悬念式标题',
      description: '引发好奇',
    },
  ];

  const templateOptions: TemplateOption[] = [
    {
      id: 'product',
      title: '产品介绍',
      description: '突出产品特点和优势，吸引用户购买',
      icon: 'box',
      color: '#3B82F6',
      content: '🔥 【产品名称】震撼上市！\n✨ 三大核心优势：[优势1]、[优势2]、[优势3]\n💡 为什么选择我们？[独特卖点]\n👉 立即体验，[行动号召]',
    },
    {
      id: 'story',
      title: '剧情脚本',
      description: '适合故事性强的视频内容',
      icon: 'masks-theater',
      color: '#8B5CF6',
      content: '🎬 故事开始...\n😲 突然发生了什么？\n💭 主角如何应对？\n🎉 最终的结局是...',
    },
    {
      id: 'knowledge',
      title: '知识科普',
      description: '专业知识分享，教育类内容',
      icon: 'graduation-cap',
      color: '#10B981',
      content: '🧠 你知道吗？[有趣的知识点]\n🔍 深入了解：[详细解释]\n💡 实用技巧：[应用方法]\n📚 扩展阅读：[相关知识]',
    },
  ];

  const keywordOptions = [
    '美食探店', '吃货必备', '网红美食', '家常菜', '厨房技巧',
    '美食教程', '深夜食堂', '地方特色', '健康饮食', '美食Vlog',
  ];

  // 事件处理函数
  const handleBackPress = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    }
  }, [router]);

  const handleGenerateTitles = useCallback(async () => {
    if (!titleInputText.trim()) {
      Alert.alert('提示', '请输入关键词或描述');
      return;
    }

    setIsGeneratingTitles(true);
    
    try {
      // 模拟AI生成过程
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('AI生成标题，提示词：', titleInputText);
    } catch (error) {
      Alert.alert('错误', '生成标题失败，请重试');
    } finally {
      setIsGeneratingTitles(false);
    }
  }, [titleInputText]);

  const handleClearTitleInput = useCallback(() => {
    setTitleInputText('');
  }, []);

  const handleTitleSelection = useCallback((titleId: string) => {
    setSelectedTitles(prev => {
      if (prev.includes(titleId)) {
        return prev.filter(id => id !== titleId);
      } else {
        // 最多选择3个标题
        if (prev.length < 3) {
          return [...prev, titleId];
        }
        return prev;
      }
    });
  }, []);

  const handleTemplateSelection = useCallback((templateId: string) => {
    setSelectedTemplateId(templateId);
    const selectedTemplate = templateOptions.find(template => template.id === templateId);
    if (selectedTemplate) {
      setTemplateContentText(selectedTemplate.content);
    }
  }, [templateOptions]);

  const handleKeywordSelection = useCallback((keyword: string) => {
    setSelectedKeywords(prev => {
      if (prev.includes(keyword)) {
        return prev.filter(k => k !== keyword);
      } else {
        return [...prev, keyword];
      }
    });
  }, []);

  const handleAddCustomKeyword = useCallback(() => {
    const keyword = customKeywordInput.trim();
    if (keyword && !selectedKeywords.includes(keyword)) {
      setSelectedKeywords(prev => [...prev, keyword]);
      setCustomKeywordInput('');
    }
  }, [customKeywordInput, selectedKeywords]);

  const handleCancelPress = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    }
  }, [router]);

  const handleApplyCopy = useCallback(() => {
    const copyData = {
      titles: selectedTitles.map(id => {
        const title = titleSuggestions.find(s => s.id === id);
        return title?.title || '';
      }),
      template: selectedTemplateId,
      templateContent: templateContentText,
      keywords: selectedKeywords,
    };

    console.log('应用文案数据：', copyData);
    Alert.alert('成功', '文案已应用到视频项目！', [
      {
        text: '确定',
        onPress: () => {
          if (router.canGoBack()) {
            router.back();
          }
        },
      },
    ]);
  }, [selectedTitles, selectedTemplateId, templateContentText, selectedKeywords, titleSuggestions, router]);

  const getSelectedTemplateTitle = useCallback(() => {
    if (!selectedTemplateId) return '未选择';
    const template = templateOptions.find(t => t.id === selectedTemplateId);
    return template?.title || '未选择';
  }, [selectedTemplateId, templateOptions]);

  return (
    <SafeAreaView style={styles.container}>
      {/* 顶部导航 */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
          <FontAwesome6 name="arrow-left" size={16} color="#64748B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>文案助手</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 标题生成区域 */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>标题生成</Text>
            <Text style={styles.sectionStatus}>已选择 {selectedTitles.length} 个</Text>
          </View>

          <TextInput
            style={styles.titleInput}
            placeholder="输入一些关键词或描述，帮助AI生成更好的标题..."
            placeholderTextColor="#94A3B8"
            value={titleInputText}
            onChangeText={setTitleInputText}
            multiline
            numberOfLines={2}
            textAlignVertical="top"
          />

          <View style={styles.generateControls}>
            <TouchableOpacity
              style={styles.generateButton}
              onPress={handleGenerateTitles}
              disabled={isGeneratingTitles}
            >
              <FontAwesome6 name="wand-magic-sparkles" size={14} color="#FFFFFF" />
              <Text style={styles.generateButtonText}>AI生成标题</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.clearButton} onPress={handleClearTitleInput}>
              <FontAwesome6 name="xmark" size={14} color="#64748B" />
            </TouchableOpacity>
          </View>

          {isGeneratingTitles ? (
            <View style={styles.loadingContainer}>
              <FontAwesome6 name="spinner" size={24} color="#080D1E" />
              <Text style={styles.loadingText}>AI正在为您生成标题...</Text>
            </View>
          ) : (
            <View style={styles.titleSuggestions}>
              {titleSuggestions.map(suggestion => (
                <TouchableOpacity
                  key={suggestion.id}
                  style={[
                    styles.titleSuggestion,
                    selectedTitles.includes(suggestion.id) && styles.titleSuggestionSelected,
                  ]}
                  onPress={() => handleTitleSelection(suggestion.id)}
                >
                  <View style={styles.titleSuggestionContent}>
                    <Text style={styles.titleSuggestionText}>{suggestion.title}</Text>
                    <Text style={styles.titleSuggestionType}>
                      {suggestion.type} • {suggestion.description}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.titleCheckbox,
                      selectedTitles.includes(suggestion.id) && styles.titleCheckboxSelected,
                    ]}
                  >
                    {selectedTitles.includes(suggestion.id) && (
                      <FontAwesome6 name="check" size={10} color="#FFFFFF" />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* 文案模板区域 */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>文案模板</Text>
            <Text style={styles.sectionStatus}>{getSelectedTemplateTitle()}</Text>
          </View>

          <View style={styles.templateList}>
            {templateOptions.map(template => (
              <TouchableOpacity
                key={template.id}
                style={[
                  styles.templateCard,
                  selectedTemplateId === template.id && styles.templateCardSelected,
                ]}
                onPress={() => handleTemplateSelection(template.id)}
              >
                <View style={styles.templateCardContent}>
                  <View style={[styles.templateIcon, { backgroundColor: template.color }]}>
                    <FontAwesome6 name={template.icon} size={16} color="#FFFFFF" />
                  </View>
                  <View style={styles.templateInfo}>
                    <Text style={styles.templateTitle}>{template.title}</Text>
                    <Text style={styles.templateDescription}>{template.description}</Text>
                    <View style={styles.templatePreview}>
                      <Text style={styles.templatePreviewText}>{template.content}</Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {selectedTemplateId && (
            <View style={styles.templateEditor}>
              <Text style={styles.templateEditorTitle}>编辑文案</Text>
              <TextInput
                style={styles.templateTextarea}
                placeholder="在这里编辑你的文案内容..."
                placeholderTextColor="#94A3B8"
                value={templateContentText}
                onChangeText={setTemplateContentText}
                multiline
                numberOfLines={6}
                textAlignVertical="top"
              />
            </View>
          )}
        </View>

        {/* 关键词推荐区域 */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>关键词推荐</Text>
            <Text style={styles.sectionStatus}>已选择 {selectedKeywords.length} 个</Text>
          </View>

          <View style={styles.keywordCloud}>
            {keywordOptions.map(keyword => (
              <TouchableOpacity
                key={keyword}
                style={[
                  styles.keywordTag,
                  selectedKeywords.includes(keyword) && styles.keywordTagSelected,
                ]}
                onPress={() => handleKeywordSelection(keyword)}
              >
                <Text
                  style={[
                    styles.keywordTagText,
                    selectedKeywords.includes(keyword) && styles.keywordTagTextSelected,
                  ]}
                >
                  {keyword}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.customKeywordContainer}>
            <TextInput
              style={styles.customKeywordInput}
              placeholder="添加自定义关键词"
              placeholderTextColor="#94A3B8"
              value={customKeywordInput}
              onChangeText={setCustomKeywordInput}
            />
            <TouchableOpacity style={styles.addKeywordButton} onPress={handleAddCustomKeyword}>
              <Text style={styles.addKeywordButtonText}>添加</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 底部间距 */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* 底部操作栏 */}
      <View style={styles.bottomActions}>
        <TouchableOpacity style={styles.cancelButton} onPress={handleCancelPress}>
          <Text style={styles.cancelButtonText}>取消</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.applyButton} onPress={handleApplyCopy}>
          <Text style={styles.applyButtonText}>应用文案</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default CopywriterScreen;

